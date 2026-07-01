import mongoose from 'mongoose';
import { connectDB } from '../config/db';
import { env } from '../config/env';
import { Experience } from '../models/Experience';
import { User, hashPassword } from '../models/User';
import { seedExperiences } from './experiences';

async function run() {
  await connectDB();

  // Experiences
  await Experience.deleteMany({});
  await Experience.insertMany(seedExperiences);
  // eslint-disable-next-line no-console
  console.log(`[seed] inserted ${seedExperiences.length} experiences`);

  // Admin user
  const adminExists = await User.findOne({ email: env.adminEmail });
  if (!adminExists) {
    await User.create({
      name: 'YaatraExpress Admin',
      email: env.adminEmail,
      passwordHash: await hashPassword(env.adminPassword),
      role: 'admin',
    });
    // eslint-disable-next-line no-console
    console.log(`[seed] created admin ${env.adminEmail} / ${env.adminPassword}`);
  } else {
    // eslint-disable-next-line no-console
    console.log('[seed] admin already exists, skipping');
  }

  // Demo traveller
  const demoEmail = 'traveller@yaatraexpress.com';
  if (!(await User.findOne({ email: demoEmail }))) {
    await User.create({
      name: 'Demo Traveller',
      email: demoEmail,
      passwordHash: await hashPassword('Travel@123'),
      role: 'user',
    });
    // eslint-disable-next-line no-console
    console.log(`[seed] created demo user ${demoEmail} / Travel@123`);
  }

  await mongoose.disconnect();
  // eslint-disable-next-line no-console
  console.log('[seed] done');
  process.exit(0);
}

run().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[seed] failed', err);
  process.exit(1);
});
