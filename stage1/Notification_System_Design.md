# Notification System Design

## Problem Statement

The objective is to build a Priority Inbox system that displays the Top 10 most important notifications from a list of notifications retrieved through the provided API.

The system prioritizes notifications based on:

1. Notification Type
2. Recency (Timestamp)

Higher-priority notifications should appear before lower-priority notifications.

---

## Notification Categories and Priorities

The following priority weights are assigned:

| Notification Type | Priority Weight |
| ----------------- | --------------- |
| Placement         | 3               |
| Result            | 2               |
| Event             | 1               |

Placement notifications are considered the most important, followed by Result notifications and then Event notifications.

---

## System Workflow

1. Authenticate using the provided API credentials.
2. Retrieve notifications from the Notifications API.
3. Assign a priority weight based on the notification type.
4. Sort notifications according to:

   * Higher priority weight first.
   * More recent timestamp first when priorities are equal.
5. Select the top 10 notifications.
6. Display the prioritized notifications to the user.

---

## Algorithm

### Step 1: Fetch Notifications

Notifications are fetched from the API endpoint using the provided Bearer token.

### Step 2: Assign Priorities

A weight mapping is used:

```javascript
const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};
```

### Step 3: Sort Notifications

Notifications are sorted using the following logic:

```javascript
notifications.sort((a, b) => {
  if (weights[b.Type] !== weights[a.Type]) {
    return weights[b.Type] - weights[a.Type];
  }

  return new Date(b.Timestamp) - new Date(a.Timestamp);
});
```

This ensures that:

* Higher-priority categories appear first.
* Within the same category, newer notifications appear first.

### Step 4: Extract Top 10

```javascript
const top10 = notifications.slice(0, 10);
```

---

## Time Complexity Analysis

### Priority Assignment

For n notifications:

O(n)

### Sorting

Sorting requires:

O(n log n)

### Top 10 Extraction

Selecting the first 10 notifications:

O(10)

### Overall Complexity

O(n log n)

---

## Efficient Handling of Incoming Notifications

If notifications continuously arrive, sorting the entire dataset repeatedly becomes inefficient.

An optimized approach is to maintain a Min Heap of size 10.

### Process

1. Calculate the priority of each incoming notification.
2. Compare it with the minimum-priority notification in the heap.
3. Replace the minimum element if the new notification has higher priority.
4. Maintain only the top 10 notifications in memory.

### Complexity

Insertion into Min Heap:

O(log 10)

This provides near-constant-time updates while continuously maintaining the Priority Inbox.

---

## Conclusion

The proposed solution retrieves notifications from the API, prioritizes them based on notification type and recency, and returns the Top 10 most relevant notifications. The design is simple, scalable, and can be further optimized using a Min Heap for real-time notification processing.
