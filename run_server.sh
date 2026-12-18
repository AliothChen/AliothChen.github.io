#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

# Prefer an isolated preview bundle when the checked-in lockfile targets another platform.
if [[ -x .bundle/preview/bin/bundle && -f .bundle/preview/Gemfile.lock ]]; then
  export GEM_HOME="$PWD/.bundle/preview"
  export GEM_PATH="$GEM_HOME"
  export PATH="$GEM_HOME/bin:$PATH"
  export BUNDLE_GEMFILE="$GEM_HOME/Gemfile"
fi

export BUNDLE_FROZEN=true
exec bundle exec jekyll serve --livereload --host 127.0.0.1 --baseurl "" "$@"
