const buildServiceQuery = (query) => {
	const mongoQuery = {};

	if (query.category) {
		mongoQuery.category = query.category;
	}

	if (query.minPrice || query.maxPrice) {
		mongoQuery.price = {};
		if (query.minPrice) mongoQuery.price.$gte = Number(query.minPrice);
		if (query.maxPrice) mongoQuery.price.$lte = Number(query.maxPrice);
	}

	if (query.rating) {
		mongoQuery["rating.average"] = { $gte: Number(query.rating) };
	}

	if (query.search) {
		mongoQuery.$text = { $search: query.search };
	}

	mongoQuery.isActive = true;
	return mongoQuery;
};

const getPagination = (query) => {
	const page = Math.max(Number(query.page || 1), 1);
	const limit = Math.min(Math.max(Number(query.limit || 10), 1), 50);
	const skip = (page - 1) * limit;
	return { page, limit, skip };
};

module.exports = {
	buildServiceQuery,
	getPagination,
};
