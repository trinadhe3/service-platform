const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
			minlength: 2,
			maxlength: 80,
		},
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
			index: true,
		},
		password: {
			type: String,
			required: true,
			minlength: 6,
			select: false,
		},
		role: {
			type: String,
			enum: ["user", "provider", "admin"],
			default: "user",
			index: true,
		},
		providerStatus: {
			type: String,
			enum: ["none", "pending", "approved", "rejected"],
			default: "none",
			index: true,
		},
		avatar: {
			type: String,
			default: "",
		},
		phone: {
			type: String,
			trim: true,
			default: "",
		},
		refreshToken: {
			type: String,
			select: false,
			default: "",
		},
	},
	{
		timestamps: { createdAt: true, updatedAt: true },
		versionKey: false,
	}
);

userSchema.pre("save", async function preSave(next) {
	if (!this.isModified("password")) {
		return next();
	}

	this.password = await bcrypt.hash(this.password, 10);
	return next();
});

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
	return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
	const obj = this.toObject();
	delete obj.password;
	delete obj.refreshToken;
	return obj;
};

module.exports = mongoose.model("User", userSchema);
