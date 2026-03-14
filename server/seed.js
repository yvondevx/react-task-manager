const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

async function seedUser(fresh = false, rollback = false) {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        if (rollback) {
            const result = await User.deleteOne({ email: 'yvon@dev.com' });
            if (result.deletedCount > 0) {
                console.log('Seed user removed: yvon@dev.com');
            } else {
                console.log('Seed user not found, nothing to rollback.');
            }
            return process.exit(0);
        }

        if (fresh) {
            await mongoose.connection.db.dropDatabase();
            console.log('Database dropped for fresh seed');
        }

        const existing = await User.findOne({ email: 'yvon@dev.com' });
        if (existing) {
            console.log('Seed user already exists. Skipping.');
            return process.exit(0);
        }

        const password = '1';
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt);

        const user = new User({
            username: 'yvon',
            email: 'yvon@dev.com',
            password: hashed,
        });

        await user.save();
        console.log('Seed user created: yvon@dev.com / 1');
        process.exit(0);
    } catch (err) {
        console.error('Operation failed', err);
        process.exit(1);
    }
}

const fresh = process.argv.includes('--fresh');
const rollback = process.argv.includes('--rollback');
seedUser(fresh, rollback);
