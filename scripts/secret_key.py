import secrets

# Générer une clé secrète de 64 caractères (512 bits)
secret_key = secrets.token_hex(64)  # 32 octets, soit 64 caractères hexadécimaux
print(secret_key)