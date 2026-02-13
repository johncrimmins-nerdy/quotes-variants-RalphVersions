const MONGO_ID_REGEX = /^[a-f0-9]{24}$/i;

const isMongoId = (id: string): boolean => MONGO_ID_REGEX.test(id);

export default isMongoId;
