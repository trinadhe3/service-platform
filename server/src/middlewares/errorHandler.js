const notFoundHandler = (req, res) => {
	res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

const globalErrorHandler = (err, _req, res, _next) => {
	// eslint-disable-next-line no-console
	console.error(err);
	const statusCode = err.statusCode || 500;
	res.status(statusCode).json({
		message: err.message || "Internal server error",
	});
};

module.exports = {
	notFoundHandler,
	globalErrorHandler,
};
