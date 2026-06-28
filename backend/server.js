const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const postRoutes = require('./routes/posts');
const categoryRoutes = require('./routes/categories');
const authRoutes = require('./routes/auth');
const cors = require('cors');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middlware
app.use(bodyParser.json());
app.use(cors());

//connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blog')
.then(async () => {
	console.log('MongoDB Connected!!');
	// Ensure default admin exists
	try{
		const adminEmail = process.env.ADMIN_EMAIL || 'admin@keera.dev';
		const existing = await User.findOne({ email: adminEmail });
		if(!existing){
			const bcrypt = require('bcryptjs');
			const salt = await bcrypt.genSalt(10);
			const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', salt);
			const admin = new User({ username: 'Keera', email: adminEmail, password: hash, role: 'admin' });
			await admin.save();
			console.log('Default admin user created: Keera ->', adminEmail);
		}
	}catch(err){
		console.log('Admin seed error', err.message);
	}

})
.catch(err => console.log('DB error' , err));

//Use Routes
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));