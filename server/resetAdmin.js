const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '.env') });

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./model/User');

async function main() {
  const MONGO_URI = process.env.MONGO_URI;
  if (!MONGO_URI) {
    console.error('MONGO_URI not set in .env');
    process.exit(1);
  }

  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGO_URI);

  const email = 'admin@gmail.com';
  const password = 'admin@123';
  const name = 'Admin';

  const hashed = await bcrypt.hash(password, 10);

  const existing = await User.findOne({ email });
  if (existing) {
    existing.password = hashed;
    existing.role = 'admin';
    existing.name = existing.name || name;
    await existing.save();
    console.log('Updated existing admin password for:', existing.email);
    await mongoose.disconnect();
    process.exit(0);
  }

  const user = await User.create({ name, email, password: hashed, role: 'admin' });
  console.log('Created admin:', user.email, 'id:', user._id.toString());

  await mongoose.disconnect();
  process.exit(0);
}

main().catch(err => {
  console.error('Error resetting/creating admin:', err);
  process.exit(1);
});
