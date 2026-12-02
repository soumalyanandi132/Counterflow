# Counterflow — Campus Queue Lab

A product management case study and interactive queue simulator exploring preordering for busy food counters. The project uses historical bakery transactions as a proxy for food-counter demand. It is not affiliated with the bakery, a campus, or the QueueLess project.

## What is real, and what is modeled?

The analysis uses 21,293 item-level source rows (including placeholder items) and 9,465 distinct transactions over 159 dates from 30 Oct 2016 through 9 Apr 2017. After ignoring `NONE` items, each `(date, transaction)` group is counted once; repeated items do not count as new orders. The busiest hour was 11:00–11:59 with 1,439 transactions; 3,907 transactions (41.3%) occurred from 11:00 inclusive to 14:00 exclusive. Dates, hours and counts come from the source data; no campus research or real pilot is claimed.

Source: [Bakery sales data analysis repository and dataset](https://github.com/ANSHUL0028/Bakery-sales-data-analysis). The dataset is historical bakery POS data, not campus data. A recorded transaction timestamp may be checkout or order time, not a customer arrival. Records may contain missing values, duplicates or incomplete days. The original data source's license is not clearly stated: this project does not redistribute the raw CSV. The small derived summary in `dist/data.json` includes a transformed sequence of seconds since midnight for the busiest day for demonstration; review source terms before reusing or redistributing data.

## Queue simulator

The simulator uses the busiest day (2017-02-04, 139 transactions) and approximates each transaction timestamp as an arrival. One first-come-first-served counter starts serving at the later of arrival and previous service completion. Walk-in service is assumed to take 90 seconds; preorder pickup takes 45 seconds. Each preorder is spread deterministically across arrivals. The same order timestamps and server are used for both cases. Wait means queueing time before service, excluding service time. The chart shows the arithmetic mean and nearest-rank 90th percentile. The slider's adoption rate determines the number of preorder pickups; the 0% setting must match the baseline.

Preorder preparation, staff effort, capacity, customers leaving, delays and shifting demand are not modeled. Service times and adoption are assumptions, not observations; waits are simulated and do not demonstrate real impact. No forecast, randomized experiment, user interviews, deployment to a real food counter, or live commercial orders are claimed.

## Product case study

- **Hypothesis:** Students and staff may value a more predictable food-counter experience; requires interviews and direct observation.
- **Users:** Students picking up food; counter staff managing order preparation and handoff.
- **MVP:** Browse an available menu, select a pickup window, and view a clear order status. Prototype only; no orders or personal data collected.
- **Prioritization:** Test pickup workflow first; defer payment, recommendation and forecasting until need and feasibility are verified.
- **Pilot plan:** With a consenting counter, record comparable baseline and intervention lunch periods. Measure median and 90th percentile wait as primary outcomes; monitor missed pickups, staff workload, and completion. Randomize comparable time blocks if feasible, predefine sample and duration, and account for day-to-day demand. No pilot has been conducted.
- **Discovery plan:** Interview students and staff, observe the current journey, verify wait durations and constraints, and revise or reject the concept based on evidence.

## Run the interactive prototype

With Python installed, in this folder run:

```bash
python -m http.server 8000 --directory dist
```

Open http://localhost:8000. The app is static and uses no API keys, server-side storage or accounts.

## Reproduce the analysis

Download the source CSV from the linked repository, save it as `bakery.csv` in this folder, and run `python analyze.py`. It generates `dist/data.json`. The source CSV is ignored by Git. Confirm that the dataset is available and that your use complies with its license and terms.

## Scope and limitations

This is an independent portfolio concept; the site does not place orders or collect user data. The case study proposes research and metrics rather than claiming to have conducted them. The data are descriptive and do not establish that preordering decreases real wait times. Check links, source terms, local public health/privacy requirements and usability before any real-world pilot.
