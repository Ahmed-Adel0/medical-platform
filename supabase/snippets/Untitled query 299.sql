select
  trigger_name,
  event_object_table,
  action_timing,
  event_manipulation
from
  information_schema.triggers;