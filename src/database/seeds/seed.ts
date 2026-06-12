import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { AppDataSource } from '../data-source';
import { User } from '@/modules/users/entities/user.entity';

async function seed() {
  await AppDataSource.initialize();

  const userRepository = AppDataSource.getRepository(User);
  const email = process.env.SEED_USER_EMAIL ?? 'admin@example.com';
  const existingUser = await userRepository.findOne({ where: { email } });

  if (!existingUser) {
    const password = await bcrypt.hash(
      process.env.SEED_USER_PASSWORD ?? 'password123',
      Number(process.env.BCRYPT_SALT_ROUNDS ?? 10),
    );

    await userRepository.save(
      userRepository.create({
        name: process.env.SEED_USER_NAME ?? 'Admin User',
        email,
        password,
      }),
    );
  }

  await AppDataSource.destroy();
}

seed().catch(async (error) => {
  console.error(error);

  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }

  process.exit(1);
});
