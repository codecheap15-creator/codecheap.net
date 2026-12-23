FROM node:24-bookworm-slim
WORKDIR /store
COPY server.cjs ./
COPY public ./public
ENV NODE_ENV=production PORT=80
USER node
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD node -e "fetch('http://127.0.0.1:80/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node","server.cjs"]
