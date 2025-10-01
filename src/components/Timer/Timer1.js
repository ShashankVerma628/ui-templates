import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import styles from "../../styles/Timer/timer1.module.css";

// Extend dayjs with plugins
dayjs.extend(utc);
dayjs.extend(timezone);

const Timer1 = ({ data }) => {
  const {
    show_days,
    days_text,
    hours_text,
    mins_text,
    sec_text,
    show_text_below_time,
    start_time,
    end_time,
    timezone: timezoneStr,
    time_text_color,
    time_text_size,
    below_text_color,
    below_text_size,
    block_background_color,
    block_border_size,
    block_min_width,
    block_size,
    block_border_color,
    show_expired_time_text,
    expired_time_text_color,
    expired_time_text_size,
    expired_time_text,
  } = data;

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    mins: 0,
    secs: 0,
  });
  const [isExpired, setIsExpired] = useState(false);

  // Calculate time remaining
  const calculateTimeLeft = () => {
    let endDate;

    if (end_time && end_time.trim()) {
      // Parse the end time
      endDate = dayjs(end_time);
      if (timezoneStr && timezoneStr.trim()) {
        endDate = endDate.tz(timezoneStr);
      }
    } else {
      // Default: 1 hour from now
      endDate = dayjs().add(1, "hour");
    }

    const now = timezoneStr ? dayjs().tz(timezoneStr) : dayjs();
    const diff = endDate.diff(now);

    if (diff <= 0) {
      return { days: 0, hours: 0, mins: 0, secs: 0 };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, mins, secs };
  };

  useEffect(() => {
    const updateTimer = () => {
      const time = calculateTimeLeft();
      setTimeLeft(time);

      // Check if timer expired
      if (
        time.days === 0 &&
        time.hours === 0 &&
        time.mins === 0 &&
        time.secs === 0
      ) {
        setIsExpired(true);
      }
    };

    // Update immediately
    updateTimer();

    // Set up interval
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [end_time, timezoneStr]);

  // Format numbers with leading zeros
  const formatTime = (num) => num.toString().padStart(2, "0");

  const time = {
    days: formatTime(timeLeft.days),
    hours: formatTime(timeLeft.hours),
    mins: formatTime(timeLeft.mins),
    secs: formatTime(timeLeft.secs),
  };

  // Timer block component with styling
  const TimerBlock = ({ value, label, showLabel }) => (
    <div
      className={styles.timer_block}
      style={{
        backgroundColor: block_background_color || "#f0f0f0",
        border: `${block_border_size || 0}px solid ${
          block_border_color || "#000"
        }`,
        minWidth: `${block_min_width || 50}px`,
        width: `${block_size || 50}px`,
        height: `${block_size || 50}px`,
      }}
    >
      <span
        className={styles.time_value}
        style={{
          color: time_text_color || "#000",
          fontSize: `${time_text_size || 14}px`,
        }}
      >
        {value}
      </span>
      {showLabel && show_text_below_time && (
        <span
          className={styles.time_label}
          style={{
            color: below_text_color || "gray",
            fontSize: `${below_text_size || 10}px`,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );

  // If expired and show_expired_time_text is true, show custom message
  if (isExpired && show_expired_time_text) {
    return (
      <div className={styles.timer_wrapper}>
        <div
          className={styles.expired_message}
          style={{
            color: expired_time_text_color || "#ff4444",
            fontSize: `${expired_time_text_size || 16}px`,
          }}
        >
          {expired_time_text || "Sale has ended!"}
        </div>
      </div>
    );
  }

  // If expired but show_expired_time_text is false, show 00:00:00:00
  if (isExpired && !show_expired_time_text) {
    return (
      <div className={styles.timer_wrapper}>
        {show_days && (
          <>
            <TimerBlock value="00" label={days_text} showLabel={true} />
            <span className={styles.separator}>:</span>
          </>
        )}
        <TimerBlock value="00" label={hours_text} showLabel={true} />
        <span className={styles.separator}>:</span>
        <TimerBlock value="00" label={mins_text} showLabel={true} />
        <span className={styles.separator}>:</span>
        <TimerBlock value="00" label={sec_text} showLabel={true} />
      </div>
    );
  }

  // Normal countdown display
  return (
    <div className={styles.timer_wrapper}>
      {show_days && (
        <>
          <TimerBlock value={time.days} label={days_text} showLabel={true} />
          <span className={styles.separator}>:</span>
        </>
      )}
      <TimerBlock value={time.hours} label={hours_text} showLabel={true} />
      <span className={styles.separator}>:</span>
      <TimerBlock value={time.mins} label={mins_text} showLabel={true} />
      <span className={styles.separator}>:</span>
      <TimerBlock value={time.secs} label={sec_text} showLabel={true} />
    </div>
  );
};

export default Timer1;
