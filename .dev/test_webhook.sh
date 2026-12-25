if [[ $# -ne 2 ]]; then
    echo "Usage: $0 <host> <text>"
    exit 1
fi

HOST="$1"
TEXT="$2"

source "$PWD/.env"

echo -e "Host: $HOST\n"

curl -i \
  -X POST \
  -H "x-telegram-bot-api-secret-token: $TELEGRAM_WEBHOOK_SECRET_TOKEN" \
  "$HOST/webhook" \
  --data @- << EOF
  {
      "message": {
          "from": {"id": "$TELEGRAM_USER_ID"},
          "text": "$TEXT",
          "chat": {"id": "$TELEGRAM_CHAT_ID", "type": "private"}
      }
  }
EOF
