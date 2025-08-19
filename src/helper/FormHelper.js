import toast from "react-hot-toast";

const FormHelper = {
  SuccessToast: (msg) => toast.success(msg),
  ErrorToast: (msg) => toast.error(msg),
};

export default FormHelper;
