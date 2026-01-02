const { eachDayOfInterval, format } = require("date-fns");

const matchingDates = (startDate, endDate, selectedDays) => {
  const daystolower = selectedDays.map((d) => d.toLowerCase());

  const allDates = eachDayOfInterval({
    start: new Date(startDate),
    end: new Date(endDate),
  });

  return allDates.filter((date) => {
    const dayName = format(date, "EEEE").toLowerCase();
    return daystolower.includes(dayName);
  });
};

module.exports = { matchingDates };
