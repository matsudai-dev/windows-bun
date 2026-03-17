FROM debian:trixie-backports

RUN apt-get update && apt-get install -y curl sudo && rm -rf /var/lib/apt/lists/* \
    && useradd -ms /bin/bash dev-user \
    && echo "dev-user ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers \
    && curl -fsSL https://raw.githubusercontent.com/tj/n/master/bin/n -o /usr/local/bin/n \
    && chmod +x /usr/local/bin/n \
    && n 24

USER dev-user
WORKDIR /home/dev-user/dev
