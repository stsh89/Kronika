if [[ $# -ne 1 ]]; then
    echo "Usage: $0 <webhook_url>"
    exit 1
fi

WEBHOOK_URL="$1"

source "$PWD/.env"

curl \
  -X POST \
  -H "Content-Type: application/json" \
  "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/setWebhook" \
  --data @- << EOF
  {
    "url": "$WEBHOOK_URL",
    "secret_token": "$TELEGRAM_WEBHOOK_SECRET_TOKEN"
  }
EOF
