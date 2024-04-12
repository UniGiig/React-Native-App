import Snackbar from "react-native-snackbar";
import Toast from "react-native-simple-toast";
import { colors } from "../constants";

function showSnackbar(error, backgroundColor, isBlack) {
  Snackbar.show({
    text: error ? error : "",
    duration: Snackbar.LENGTH_LONG,
    backgroundColor: backgroundColor
      ? backgroundColor
      : colors.TEXT_INPUT_ERROR_COLOR,
    textColor: isBlack ? colors.TEXT_COLOR : colors.WHITE,
  });
}
function showToast(error, position, isLong) {
  Toast.showWithGravity(
    error,
    isLong ? Toast.LONG : Toast.SHORT,
    position == "top" ? Toast.TOP : Toast.BOTTOM
  );
}

export default { showToast, showSnackbar };
