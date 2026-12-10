const config = {
  layers: [
    {
      colour: "#8d90b7",
      density: 50,
    },
    {
      density: 15,
      image: "/assets/snowflake.png",
      rotate: true,
      size: {
        min: 8,
        max: 12,
      },
      mode: "image",
    },
    {
      density: 50,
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
