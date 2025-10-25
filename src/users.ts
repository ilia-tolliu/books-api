import {Request, Response} from "express";
import {parseNewUser} from "#userWithPassword";
import {addUser} from "#storage";

export async function registerUser(req: Request, res: Response) {
    const newUser = parseNewUser(req.body);
    const user = await addUser(newUser);
    res.send(user);
}
