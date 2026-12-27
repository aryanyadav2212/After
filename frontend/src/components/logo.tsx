import { Link } from "react-router-dom";
import { APP_NAME, serif } from "../Brand.ts";

export default function Logo() {
    return <Link to="/" className={`${serif} text-2xl text-black`}>{APP_NAME}</Link>;
}