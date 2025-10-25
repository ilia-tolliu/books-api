import {Request, Response} from "express";
import {parseLogin, parseNewUser} from "#user";
import {addUser, validateLogin} from "#storage";
import {issueJwt} from "#jwt";

export async function registerUser(req: Request, res: Response) {
    const newUser = parseNewUser(req.body);
    const user = await addUser(newUser);
    res.send(user);
}

export async function authenticateUser(req: Request, res: Response) {
    const login = parseLogin(req.body);
    const user = validateLogin(login);
    const jwt = await issueJwt(user.id);
    const expiryDate = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
    res.cookie("books-api-token", jwt, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
        expires: expiryDate
    });
    res.status(204).send();
}