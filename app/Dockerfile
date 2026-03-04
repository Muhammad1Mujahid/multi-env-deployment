FROM nginx:alpine

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom nginx config
COPY nginx-container.conf /etc/nginx/conf.d/default.conf

# Copy website files
COPY index.html /usr/share/nginx/html/
COPY css /usr/share/nginx/html/css/
COPY js /usr/share/nginx/html/js/

# Create a startup script to inject environment variables
RUN echo '#!/bin/sh' > /docker-entrypoint.d/40-inject-env.sh && \
    echo 'cat > /usr/share/nginx/html/env-config.js << EOF' >> /docker-entrypoint.d/40-inject-env.sh && \
    echo 'window.ENV_NAME = "${ENVIRONMENT}";' >> /docker-entrypoint.d/40-inject-env.sh && \
    echo 'window.APP_VERSION = "${APP_VERSION}";' >> /docker-entrypoint.d/40-inject-env.sh && \
    echo 'window.SERVER_IP = "${SERVER_IP}";' >> /docker-entrypoint.d/40-inject-env.sh && \
    echo 'EOF' >> /docker-entrypoint.d/40-inject-env.sh && \
    chmod +x /docker-entrypoint.d/40-inject-env.sh

# Update the HTML to include the env config
RUN sed -i 's|</head>|<script src="env-config.js"></script></head>|' /usr/share/nginx/html/index.html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
