import { SignUpView } from "@/components/auth/sign-up-view";
import { requireUnauth } from "@/lib/auth/auth-utils";

async function Page() {
    await requireUnauth();
    return (
        <SignUpView />
    )
}

export default Page