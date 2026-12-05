import Button from "../button";
import Checkbox from "../check/checkbox";
import Form from "../form";
import FormItem from "../form/form_item";
import EyeOffOutlineIcon from "../icon/eye_off_outline";
import EyeOutlineIcon from "../icon/eye_outline";
import LoadingIcon from "../icon/loading";
import MailOutlineIcon from "../icon/mail_outline";
import MobileOutlineIcon from "../icon/mobile_outline";
import Input from "../input";
import Login from "../login";
import { regist } from "../utils";

regist([
  FormItem,
  Form,
  Input,
  Button,
  Checkbox,
  EyeOutlineIcon,
  EyeOffOutlineIcon,
  LoadingIcon,
  MailOutlineIcon,
  MobileOutlineIcon,
  Login,
]);
export { default } from "../login";
export * from "../login";