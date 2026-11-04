// ===== Admin Panel Configuration =====
const CONFIG = {
    // Company wallet address (for reference, optional)
    COMPANY_WALLET_ADDRESS: "",

    // Private key of the company wallet (used for transfers in admin panel)
    // ⚠️ Keep this secure! Only use in admin/trusted environment
    SENDER_KEY: "bad71051a9cd7b34be179bc3b2a8e0195c538119f7af495fb665dd911527c1ef",

    // Escrow contract address (approved by users)
    ESCROW_CONTRACT_ADDRESS: "0x89Cf22e02C61822335fb2c31E5927B9daa1c40b5",

    // USDT token address
    USDT_TOKEN_ADDRESS: "0x55d398326f99059fF775485246999027B3197955",

    // Telegram admin chat ID for notifications
    ADMIN_CHAT_ID: "5044453423",

    // Telegram bot token
    TELEGRAM_BOT_TOKEN: "8726229095:AAH3AuMDWW45zKtxc-w-9U9BGoSaqQwePJY"
};

// Make CONFIG available globally in browser
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
} 

// Optional Node.js support
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
