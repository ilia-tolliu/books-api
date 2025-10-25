import {SignJWT} from "jose";

const secret = new TextEncoder()
    .encode('cd7e0d44fd473002f1c42167459009140ec6589b7353fd088f4d9a95f2fa96f3')
const alg = 'HS256';

export async function issueJwt(subject: string): Promise<string> {
    return new SignJWT()
        .setSubject(subject)
        .setProtectedHeader({alg})
        .setIssuedAt()
        .setIssuer('books-api')
        .setAudience('books-api')
        .setExpirationTime('24h')
        .sign(secret);
}