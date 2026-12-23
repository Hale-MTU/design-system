**Dialog** — a question that has to be answered before going on: a deletion, a value to type, leaving with changes. The title asks, the button answers with a verb. Two buttons at most, both text, the action last.

Not for news the person need not act on (say it on the screen), nor for a long form (that is a screen of its own).

```jsx
<Dialog title="Delete this entry?" confirmLabel="Delete" destructive onConfirm={remove} onDismiss={close}>
  It is removed from Health Connect too.
</Dialog>
```
