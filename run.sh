#!/usr/bin/env bash
#
# YaatraExpress — one-stop run script
# ------------------------------------
# Usage:
#   ./run.sh docker     Build & start everything with Docker Compose (recommended)
#   ./run.sh dev        Run all services locally in dev mode (hot reload)
#   ./run.sh seed       Seed MongoDB with experiences + demo accounts
#   ./run.sh build      Build all three services (api, frontend, booking-service)
#   ./run.sh stop       Stop Docker stack and any local dev processes
#   ./run.sh help       Show this help
#
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

# ---- config (override via env) ----
MONGO_URI="${MONGO_URI:-mongodb://localhost:27017/yaatraexpress}"
API_PORT="${API_PORT:-4000}"
BOOKING_PORT="${BOOKING_PORT:-8080}"
WEB_PORT="${WEB_PORT:-5173}"
JWT_SECRET="${JWT_SECRET:-dev-secret-change-me}"

# Use sudo for Docker if requested (SUDO_DOCKER=1 ./run.sh dev)
DOCKER="docker"
[ "${SUDO_DOCKER:-0}" = "1" ] && DOCKER="sudo docker"

# ---- pretty output ----
c_blue='\033[0;34m'; c_green='\033[0;32m'; c_yellow='\033[0;33m'; c_red='\033[0;31m'; c_dim='\033[2m'; c_off='\033[0m'
log()  { echo -e "${c_blue}▶${c_off} $*"; }
ok()   { echo -e "${c_green}✓${c_off} $*"; }
warn() { echo -e "${c_yellow}!${c_off} $*"; }
err()  { echo -e "${c_red}✗${c_off} $*" >&2; }

PIDS=()
cleanup() {
  echo ""
  log "shutting down local services…"
  for pid in "${PIDS[@]:-}"; do kill "$pid" 2>/dev/null || true; done
  wait 2>/dev/null || true
  ok "stopped"
}

# ---------------------------------------------------------------------------
# helpers
# ---------------------------------------------------------------------------
docker_present() { command -v docker >/dev/null 2>&1; }
docker_usable()  { docker_present && $DOCKER info >/dev/null 2>&1; }

# Port MongoDB should be reachable on (parsed from MONGO_URI, default 27017)
mongo_port() { echo "$MONGO_URI" | grep -oE ':[0-9]{2,5}' | head -1 | tr -d ':'; }
mongo_listening() {
  local p="${1:-27017}"
  { ss -ltn 2>/dev/null || netstat -ltn 2>/dev/null; } | grep -qE "[:.]${p}([^0-9]|$)"
}

ensure_mongo() {
  # If the caller supplied a remote MONGO_URI, trust it.
  case "$MONGO_URI" in
    mongodb://localhost*|mongodb://127.0.0.1*) ;;  # local — we manage it
    *) ok "using external Mongo: $MONGO_URI"; return 0 ;;
  esac

  local port; port="$(mongo_port)"; port="${port:-27017}"

  # 1) Already running (any source: local install, sudo docker, etc.)? Just use it.
  if mongo_listening "$port"; then
    ok "MongoDB already running on :$port"; return 0
  fi

  # 2) Docker we can use directly
  if docker_usable; then
    if $DOCKER ps -a --format '{{.Names}}' | grep -q '^yx-mongo$'; then
      $DOCKER start yx-mongo >/dev/null
    else
      log "starting MongoDB (mongo:7) in Docker…"
      $DOCKER run -d --name yx-mongo -p "${port}:27017" mongo:7 >/dev/null
    fi
    for _ in $(seq 1 30); do
      mongo_listening "$port" && { ok "MongoDB ready on :$port"; return 0; }
      sleep 1
    done
    err "MongoDB did not become ready in time"; return 1
  fi

  # 3) Docker is installed but not usable by this user (socket permission / daemon down)
  if docker_present; then
    err "Docker is installed but not accessible for your user (no socket permission or daemon not running)."
    echo "  Pick one:"
    echo "   • Grant your user Docker access (recommended, one-time):"
    echo "       sudo usermod -aG docker \$USER && newgrp docker      # then: ./run.sh dev"
    echo "   • Start Mongo once with sudo, then re-run this script:"
    echo "       sudo docker run -d -p ${port}:27017 --name yx-mongo mongo:7   # then: ./run.sh dev"
    echo "   • Let this script use sudo for Docker only:"
    echo "       SUDO_DOCKER=1 ./run.sh dev"
    return 1
  fi

  # 4) No Docker at all — maybe a local mongod
  if command -v mongod >/dev/null 2>&1; then
    warn "No Docker. Start your local mongod (listening at $MONGO_URI), then re-run."
    return 1
  fi

  err "No running MongoDB, no Docker, and no local mongod found."
  echo "  Options:"
  echo "   • Install MongoDB Community Server, or"
  echo "   • Install Docker, then:  sudo docker run -d -p ${port}:27017 --name yx-mongo mongo:7"
  return 1
}

npm_install_if_needed() {
  local dir="$1"
  if [ ! -d "$dir/node_modules" ]; then
    log "installing dependencies in $dir …"
    ( cd "$dir" && npm install )
  fi
}

wait_for_http() {
  local url="$1" name="$2" tries="${3:-60}"
  for _ in $(seq 1 "$tries"); do
    if [ "$(curl -s -o /dev/null -w '%{http_code}' "$url" 2>/dev/null)" = "200" ]; then
      ok "$name is up ($url)"; return 0
    fi
    sleep 1
  done
  warn "$name did not respond at $url yet (continuing)"
}

# ---------------------------------------------------------------------------
# commands
# ---------------------------------------------------------------------------
cmd_docker() {
  if ! docker_usable; then
    err "Docker is not accessible for your user (socket permission or daemon not running)."
    echo "  Fix once with:  sudo usermod -aG docker \$USER && newgrp docker"
    echo "  …or run:        SUDO_DOCKER=1 ./run.sh docker"
    exit 1
  fi
  log "building & starting the full stack with Docker Compose…"
  $DOCKER compose up --build -d
  log "waiting for the API to come up…"
  wait_for_http "http://localhost:${API_PORT}/api/health" "API" 90
  log "seeding database…"
  $DOCKER compose exec -T api node dist/seed/seed.js || warn "seed failed (run './run.sh seed' once the API is healthy)"
  echo ""
  ok "Stack is live:"
  echo -e "   ${c_dim}Frontend${c_off}  http://localhost:${WEB_PORT}"
  echo -e "   ${c_dim}API${c_off}       http://localhost:${API_PORT}/api/health"
  echo -e "   ${c_dim}Booking${c_off}   http://localhost:${BOOKING_PORT}/api/v1/bookings/health"
  echo -e "   ${c_dim}Logs${c_off}      docker compose logs -f"
  echo -e "   ${c_dim}Stop${c_off}      ./run.sh stop"
}

cmd_build() {
  log "building Node API…";      ( cd api && npm_install_if_needed . && npm run build ) && ok "api built"
  log "building frontend…";      ( cd frontend && npm_install_if_needed . && npm run build ) && ok "frontend built"
  log "building Java service…";  ( cd booking-service && mvn -q -DskipTests package ) && ok "booking-service built"
}

cmd_seed() {
  ensure_mongo || exit 1
  npm_install_if_needed api
  ( cd api && npm run build >/dev/null 2>&1 || true )
  log "seeding $MONGO_URI …"
  ( cd api && MONGO_URI="$MONGO_URI" npm run seed )
}

cmd_dev() {
  trap cleanup EXIT INT TERM
  ensure_mongo || exit 1

  # 1) Java booking service (build jar if missing)
  if [ ! -f booking-service/target/booking-service-1.0.0.jar ]; then
    log "building Java booking service (first run)…"
    ( cd booking-service && mvn -q -DskipTests package )
  fi
  log "starting Java booking service on :${BOOKING_PORT} …"
  SPRING_DATA_MONGODB_URI="$MONGO_URI" SERVER_PORT="$BOOKING_PORT" \
    java -jar booking-service/target/booking-service-1.0.0.jar > /tmp/yx-booking.log 2>&1 &
  PIDS+=($!)
  wait_for_http "http://localhost:${BOOKING_PORT}/api/v1/bookings/health" "Booking service" 60

  # 2) Seed (idempotent for users; resets experiences)
  npm_install_if_needed api
  ( cd api && npm run build >/dev/null 2>&1 || true )
  log "seeding database…"
  ( cd api && MONGO_URI="$MONGO_URI" npm run seed >/tmp/yx-seed.log 2>&1 ) && ok "seeded" || warn "seed had issues (see /tmp/yx-seed.log)"

  # 3) Node API (hot reload)
  log "starting Node API on :${API_PORT} …"
  ( cd api && PORT="$API_PORT" MONGO_URI="$MONGO_URI" BOOKING_SERVICE_URL="http://localhost:${BOOKING_PORT}" \
      JWT_SECRET="$JWT_SECRET" CLIENT_ORIGIN="http://localhost:${WEB_PORT}" npm run dev ) &
  PIDS+=($!)

  # 4) Frontend (Vite hot reload)
  npm_install_if_needed frontend
  log "starting frontend on :${WEB_PORT} …"
  ( cd frontend && VITE_API_URL="http://localhost:${API_PORT}/api" npm run dev -- --port "$WEB_PORT" ) &
  PIDS+=($!)

  echo ""
  ok "Dev stack running — press Ctrl+C to stop all"
  echo -e "   ${c_dim}Frontend${c_off}  http://localhost:${WEB_PORT}"
  echo -e "   ${c_dim}API${c_off}       http://localhost:${API_PORT}/api"
  echo -e "   ${c_dim}Booking${c_off}   http://localhost:${BOOKING_PORT}  ${c_dim}(logs: /tmp/yx-booking.log)${c_off}"
  echo -e "   ${c_dim}Admin${c_off}     admin@yaatraexpress.com / Admin@123"
  wait
}

cmd_stop() {
  if docker_usable; then
    log "stopping Docker Compose stack…"
    $DOCKER compose down 2>/dev/null || true
  fi
  log "stopping any local dev processes on :${API_PORT}, :${BOOKING_PORT}, :${WEB_PORT} …"
  for port in "$API_PORT" "$BOOKING_PORT" "$WEB_PORT"; do
    fuser -k "${port}/tcp" 2>/dev/null || true
  done
  ok "stopped"
}

cmd_help() { sed -n '3,11p' "$0" | sed 's/^# \{0,1\}//'; }

# ---------------------------------------------------------------------------
case "${1:-help}" in
  docker) cmd_docker ;;
  dev)    cmd_dev ;;
  seed)   cmd_seed ;;
  build)  cmd_build ;;
  stop)   cmd_stop ;;
  help|-h|--help) cmd_help ;;
  *) err "unknown command: $1"; echo; cmd_help; exit 1 ;;
esac
