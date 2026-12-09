const config = {
  layers: [
    {
      colour: "#8d90b7",
      density: 75,
    },
    {
      density: 25,
      image: "/assets/snowflake.png",
      rotate: true,
      size: {
        min: 10,
        max: 10,
      },
      mode: "image",
    },
    {
      density: 75,
    },
  ],
};

const schedule = {
  from: {
    month: 12,
    day: 1,
  },
  to: {
    month: 1,
    day: 1,
  },
};

snowfall.schedule(schedule, config);
