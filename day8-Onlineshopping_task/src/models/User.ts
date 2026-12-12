export abstract class User {

    public userId: number;
    protected name: string;
    protected email: string;

    constructor(userId: number, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    abstract displayRole(): void;

    login(): void {
        console.log(this.name + " logged in successfully");
    }
}