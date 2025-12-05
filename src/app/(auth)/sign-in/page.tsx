import { SignInView } from "@/components/auth/sign-in-view";
import { requireUnauth } from "@/lib/auth/auth-utils";


export default async function Page() {
    await requireUnauth();
    return (
        <div>
            <SignInView />
        </div>

    )
}