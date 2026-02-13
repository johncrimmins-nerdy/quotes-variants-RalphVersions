FROM node:18.17-alpine AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json .npmrc ./

ARG VT_GITHUB_TOKEN
ARG GEMFURY_TOKEN
ENV VT_GITHUB_TOKEN=${VT_GITHUB_TOKEN}
ENV GEMFURY_TOKEN=${GEMFURY_TOKEN}

RUN echo "GEMFURY_TOKEN"
RUN echo ${GEMFURY_TOKEN} | cut -c1-10

RUN npm config set "//npm.pkg.github.com/:_authToken" "${VT_GITHUB_TOKEN}"
RUN npm config set "//npm.fury.io/varsity/:_authToken" "${GEMFURY_TOKEN}"

RUN npm ci

# Rebuild the source code only when needed
FROM node:18.17-alpine AS runner
WORKDIR /app

ARG VT_GITHUB_TOKEN
ENV VT_GITHUB_TOKEN=${VT_GITHUB_TOKEN}

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Uncomment the following line in case you want to disable telemetry during runtime.
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

ARG ENVIRONMENT
ENV ENVIRONMENT=${ENVIRONMENT:-dv}

# Before building and starting the server, we use env-cmd to preload the appropriate env file
# from the ENVIRONMENT. Note that the build command also calls env-cmd which then loads the
# default .env file for any unset variables.
#
# Even if there is no found env file (e.g. if ENVIRONMENT is blank) the --fallback param causes
# env-cmd to continue anyway without failing.
#
RUN npx env-cmd -f ".env.${ENVIRONMENT}" --fallback --no-override npm run build

# All building has been done as the root user, now for security we change the user to something
# else, preventing malicious scripts from messing with the operating system.
USER nextjs

EXPOSE 3000

# Start the standalone nodejs server
CMD ["npx", "env-cmd", "-f", ".env.${ENVIRONMENT}", "--fallback", "--no-override", "npm", "start"]
