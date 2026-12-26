FROM ruby:3.3-slim
RUN apt-get update -qq && apt-get install -y -qq build-essential git >/dev/null
WORKDIR /gems
COPY Gemfile Gemfile.lock ./
RUN bundle install --jobs 4
ENV BUNDLE_GEMFILE=/gems/Gemfile PAGES_DISABLE_NETWORK=1
WORKDIR /site
