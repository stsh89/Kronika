if [[ $# -ne 2 ]]; then
    echo "Usage: $0 <--local|--prod> <command>"
    exit 1
fi

APP_ENV="$1"
COMMAND="$2"

source "$PWD/.env"

case "$APP_ENV" in
    --local)
        echo "Running in LOCAL environment"
        HOST="http://localhost:5173"
        ;;
    --prod)
        echo "Running in PRODUCTION environment"
        HOST="https://kronika.fembot.workers.dev"
        ;;
    *)
        echo "Error: First argument must be --local or --prod"
        exit 1
        ;;
esac

echo -e "Host: $HOST\n"

curl -i \
  -X POST \
  -H "x-telegram-bot-api-secret-token: $TELEGRAM_WEBHOOK_SECRET_TOKEN" \
  "$HOST/webhook" \
  --data @- << EOF
  {
      "message": {
          "from": {"id": "$TELEGRAM_USER_ID"},
          "text": "$COMMAND",
          "chat": {"id": "$TELEGRAM_CHAT_ID", "type": "private"}
      }
  }
EOF
