import { headers } from 'next/headers';

const getRequestPath = () => headers().get('x-nme-path');
export default getRequestPath;
