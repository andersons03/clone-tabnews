import { createRouter } from "next-connect";
import controller from "infra/controller";
import user from "models/user.js";
import session from "models/session";

const router = createRouter();

router.get(getHandler);

export default router.handler(controller.errorHandlers);

async function getHandler(request, response) {
  const sessionToken = request.cookies.session_id;

  const sessionObjt = await session.findOneValidByToken(sessionToken);
  const renewedSessionObject = await session.renew(sessionObjt.id);

  controller.setSessionCookie(renewedSessionObject.token, response);

  const userFound = await user.findOneById(sessionObjt.user_id);

  response.setHeader(
    "Cache-Control",
    "no-store, no-cahe, max-age=0, must-revalidade",
  );
  response.status(200).json(userFound);
}
