# Setup lazygit

if ! command -v lazygit >/dev/null 2>&1; then
  curl -fsSL https://raw.githubusercontent.com/jesseduffield/lazygit/HEAD/install.sh | sh
fi

# Setup mise

if ! command -v mise >/dev/null 2>&1; then
  curl -fsSL https://mise.run | sh
fi


# Setup Node

if ! command -v node >/dev/null 2>&1; then
  mise use --global node@26
fi
