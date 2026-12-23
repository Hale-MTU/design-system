// The components _ds_bundle.js puts on window, as the screens in ui_kits/ read them.
import type { Button } from '../components/buttons/Button'
import type { IconButton } from '../components/buttons/IconButton'
import type { Card } from '../components/cards/Card'
import type { DailyGoalCard } from '../components/cards/DailyGoalCard'
import type { InsightStatCard } from '../components/cards/InsightStatCard'
import type { MetricCard } from '../components/cards/MetricCard'
import type { MetricStatCard } from '../components/cards/MetricStatCard'
import type { SummaryRingCard } from '../components/cards/SummaryRingCard'
import type { MetricBarChart } from '../components/charts/MetricBarChart'
import type { MetricLineChart } from '../components/charts/MetricLineChart'
import type { PeriodHeatmap } from '../components/charts/PeriodHeatmap'
import type { Sparkline } from '../components/charts/Sparkline'
import type { AccentIconChip } from '../components/data-display/AccentIconChip'
import type { DetailRow } from '../components/data-display/DetailRow'
import type { Dialog } from '../components/data-display/Dialog'
import type { EmptyState } from '../components/data-display/EmptyState'
import type { Icon } from '../components/data-display/Icon'
import type { ReadinessBanner } from '../components/data-display/ReadinessBanner'
import type { SettingsListItem } from '../components/data-display/SettingsListItem'
import type { Checkbox } from '../components/forms/Checkbox'
import type { FilterChip } from '../components/forms/FilterChip'
import type { RadioGroup } from '../components/forms/RadioGroup'
import type { SegmentedButtons } from '../components/forms/SegmentedButtons'
import type { Select } from '../components/forms/Select'
import type { Slider } from '../components/forms/Slider'
import type { Switch } from '../components/forms/Switch'
import type { SwitchRow } from '../components/forms/SwitchRow'
import type { TextField } from '../components/forms/TextField'
import type { AchievementBadge } from '../components/insights/AchievementBadge'
import type { CrossMetricInsightCard } from '../components/insights/CrossMetricInsightCard'
import type { DataConfidenceCard } from '../components/insights/DataConfidenceCard'
import type { PermissionCallout } from '../components/insights/PermissionCallout'
import type { SensorStatusCard } from '../components/insights/SensorStatusCard'
import type { BottomNavBar } from '../components/navigation/BottomNavBar'
import type { DateNavigator } from '../components/navigation/DateNavigator'
import type { SectionHeader } from '../components/navigation/SectionHeader'
import type { StepBar } from '../components/navigation/StepBar'
import type { TimeRangeSelector } from '../components/navigation/TimeRangeSelector'
import type { TopBar } from '../components/navigation/TopBar'

declare global {
  interface Window {
    OpenVitalsDesignSystem_626946: {
      Button: typeof Button
      IconButton: typeof IconButton
      Card: typeof Card
      DailyGoalCard: typeof DailyGoalCard
      InsightStatCard: typeof InsightStatCard
      MetricCard: typeof MetricCard
      MetricStatCard: typeof MetricStatCard
      SummaryRingCard: typeof SummaryRingCard
      MetricBarChart: typeof MetricBarChart
      MetricLineChart: typeof MetricLineChart
      PeriodHeatmap: typeof PeriodHeatmap
      Sparkline: typeof Sparkline
      AccentIconChip: typeof AccentIconChip
      DetailRow: typeof DetailRow
      Dialog: typeof Dialog
      EmptyState: typeof EmptyState
      Icon: typeof Icon
      ReadinessBanner: typeof ReadinessBanner
      SettingsListItem: typeof SettingsListItem
      Checkbox: typeof Checkbox
      FilterChip: typeof FilterChip
      RadioGroup: typeof RadioGroup
      SegmentedButtons: typeof SegmentedButtons
      Select: typeof Select
      Slider: typeof Slider
      Switch: typeof Switch
      SwitchRow: typeof SwitchRow
      TextField: typeof TextField
      AchievementBadge: typeof AchievementBadge
      CrossMetricInsightCard: typeof CrossMetricInsightCard
      DataConfidenceCard: typeof DataConfidenceCard
      PermissionCallout: typeof PermissionCallout
      SensorStatusCard: typeof SensorStatusCard
      BottomNavBar: typeof BottomNavBar
      DateNavigator: typeof DateNavigator
      SectionHeader: typeof SectionHeader
      StepBar: typeof StepBar
      TimeRangeSelector: typeof TimeRangeSelector
      TopBar: typeof TopBar
    }
  }

  /** What the router in ui_kits/openvitals-app/index.html passes every screen. */
  interface ScreenProps {
    nav: (route: string) => void
  }
}

export {}
