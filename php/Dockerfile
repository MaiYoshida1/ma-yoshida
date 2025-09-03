FROM php:8.3-fpm-alpine

RUN apk add --no-cache \
    git unzip curl libpq-dev oniguruma-dev icu-dev libzip-dev zlib-dev \
 && docker-php-ext-configure intl \
 && docker-php-ext-install -j$(nproc) pdo_pgsql intl zip opcache mbstring

# 推奨: php.ini の軽い調整（任意）
# RUN { \
#       echo "memory_limit=512M"; \
#       echo "upload_max_filesize=32M"; \
#       echo "post_max_size=32M"; \
#       echo "expose_php=0"; \
#     } > "$PHP_INI_DIR/conf.d/custom.ini"

WORKDIR /var/www/html