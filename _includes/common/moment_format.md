## {{ include.title }}

<!-- {: .-three-column} -->

### Examples

#### Date

| Example                   | Output                 |
| ------------------------- | ---------------------- |
| `YYYY-MM-DD`              | 2014-01-01             |
| `dddd, MMMM Do YYYY`      | Friday, May 16th 2014  |
| `dddd [the] Do [of] MMMM` | Friday the 16th of May |

#### Time

| Example   | Output   |
| --------- | -------- |
| `hh:mm a` | 12:30 pm |

Moment.js tokens; [date-fns](https://date-fns.org/docs/format) and Java [SimpleDateFormat](https://docs.oracle.com/en/java/javase/27/docs/api/java.base/java/text/SimpleDateFormat.html) use different ones. Moment itself is in maintenance mode.

See: [Format](https://momentjs.com/docs/#/displaying/format/)

### Date tokens

| Token  | Output          | Description               |
| ------ | --------------- | ------------------------- |
| `d`    | `0`..`6`        | Weekday, Sunday is 0      |
| `dd`   | `Su`            | Weekday, two letters      |
| `ddd`  | `Sun`           | Weekday, short            |
| `dddd` | `Sunday`        | Weekday, full             |
| --- | --- | --- |
| `YY`   | `13`            | Year, two digits          |
| `YYYY` | `2013`          | Year, four digits         |
| --- | --- | --- |
| `M`    | `1`..`12`       | Month, January is 1       |
| `Mo`   | `1st`..`12th`   | Month, ordinal            |
| `MM`   | `01`..`12`      | Month, two digits         |
| `MMM`  | `Jan`           | Month name, short         |
| `MMMM` | `January`       | Month name, full          |
| --- | --- | --- |
| `D`    | `1`..`31`       | Day of month              |
| `Do`   | `1st`..`31st`   | Day of month, ordinal     |
| `DD`   | `01`..`31`      | Day of month, two digits  |
<!-- {: .-headers} -->

See: [Format](https://momentjs.com/docs/#/displaying/format/)

### Quarter and week tokens

| Token  | Output       | Description              |
| ------ | ------------ | ------------------------ |
| `Q`    | `1`..`4`     | Quarter                  |
| `Qo`   | `1st`..`4th` | Quarter, ordinal         |
| --- | --- | --- |
| `DDD`  | `1`..`365`   | Day of year              |
| `DDDo` | `1st`..`365th` | Day of year, ordinal   |
| `DDDD` | `001`..`365` | Day of year, three digits |
| --- | --- | --- |
| `w`    | `1`..`53`    | Week of year             |
| `wo`   | `1st`..`53rd` | Week of year, ordinal   |
| `ww`   | `01`..`53`   | Week of year, two digits |
<!-- {: .-headers} -->

See: [Format](https://momentjs.com/docs/#/displaying/format/)

### Time tokens

| Token | Output          | Description               |
| ----- | --------------- | ------------------------- |
| `H`   | `0`..`23`       | Hour, 24-hour             |
| `HH`  | `00`..`23`      | Hour, 24-hour, two digits |
| `h`   | `1`..`12`       | Hour, 12-hour             |
| `hh`  | `01`..`12`      | Hour, 12-hour, two digits |
| `m`   | `0`..`59`       | Minute                    |
| `mm`  | `00`..`59`      | Minute, two digits        |
| `s`   | `0`..`59`       | Second                    |
| `ss`  | `00`..`59`      | Second, two digits        |
| --- | --- | --- |
| `a`   | `am`            | Meridiem, lowercase       |
| `A`   | `AM`            | Meridiem, uppercase       |
| `Z`   | `+07:00`        | Offset, with colon        |
| `ZZ`  | `+0730`         | Offset, without colon     |
| --- | --- | --- |
| `S`   | `0`..`9`        | Decisecond                |
| `SS`  | `00`..`99`      | Centisecond               |
| `SSS` | `000`..`999`    | Millisecond               |
| --- | --- | --- |
| `X`   | `1360013296`    | Unix timestamp, seconds   |
| `x`   | `1360013296123` | Unix timestamp, milliseconds |
<!-- {: .-headers} -->

See: [Format](https://momentjs.com/docs/#/displaying/format/)

### Presets

| Example | Output                           |
| ------- | -------------------------------- |
| `LT`    | 8:30 PM                          |
| `LTS`   | 8:30:25 PM                       |
| ---     | ---                              |
| `LL`    | August 2, 1985                   |
| `ll`    | Aug 2, 1985                      |
| ---     | ---                              |
| `LLL`   | August 2, 1985 8:30 PM           |
| `lll`   | Aug 2, 1985 8:30 PM              |
| ---     | ---                              |
| `LLLL`  | Friday, August 2, 1985 8:30 PM   |
| `llll`  | Fri, Aug 2, 1985 8:30 PM         |

See: [Long date formats](https://momentjs.com/docs/#/customization/long-date-formats/)
