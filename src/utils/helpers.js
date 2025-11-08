import { toast } from "react-toastify";

export const successNotification = (message) => {
  toast.success(message);
};

export const errorNotification = (message) => toast.error(message);

export const infoNotification = (message) => toast.info(message);

export const currencyFormatter = () => {
   const fmt = new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency:"NGN"
   })
   return fmt.format()
}