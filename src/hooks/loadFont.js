
import WebFont from "webfontloader";

export const loadFont = (fontFamily) => {
  WebFont.load({
    google: {
      families: [fontFamily],
    },
  });
};
