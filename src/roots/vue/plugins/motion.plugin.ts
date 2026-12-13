import { MotionPlugin } from '@vueuse/motion';
export const MotionPluginOptions = {
  directives: {
    'show-up': {
      initial: {
        opacity: 0,
        y: 50,
      },
      enter: {
        opacity: 1,
        y: 0,
        transition: {
          type: 'tweet',
        },
      },
    },
    'press-shrink': {
      initial: {
        scale: 1,
      },
      hovered: {
        scale: 1,
      },
      tapped: {
        scale: 0.98,
      },
    },
  },
};

export const motionPlugin = MotionPlugin;
