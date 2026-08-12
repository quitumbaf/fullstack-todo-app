class User {
    constructor({user_id, name, email, password_hash, status, created_at}) {
        this.id = user_id;
        this.name = name;
        this.email = email;
        this.password_hash = password_hash;
        this.status = status;
        this.created_at = created_at;
    }
}

module.exports = User;