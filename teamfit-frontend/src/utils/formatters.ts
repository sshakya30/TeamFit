// Currency formatting
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

// Number formatting with commas
export function formatNumber(num: number, decimals: number = 0): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

// Percentage formatting
export function formatPercentage(value: number, decimals: number = 0): string {
  return `${formatNumber(value, decimals)}%`;
}

// File size formatting
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

// Duration formatting (minutes to human-readable)
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (mins === 0) {
    return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  }

  return `${hours}h ${mins}m`;
}

// Phone number formatting (US format)
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');

  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }

  if (cleaned.length === 11 && cleaned.startsWith('1')) {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }

  return phone;
}

// Credit card formatting
export function formatCreditCard(cardNumber: string): string {
  const cleaned = cardNumber.replace(/\s/g, '');
  const groups = cleaned.match(/.{1,4}/g) || [];
  return groups.join(' ');
}

// Mask credit card (show only last 4 digits)
export function maskCreditCard(cardNumber: string): string {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (cleaned.length < 4) return cardNumber;
  return `•••• •••• •••• ${cleaned.slice(-4)}`;
}

// Name formatting (capitalize each word)
export function formatName(name: string): string {
  return name
    .trim()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// Full name from first and last
export function formatFullName(firstName: string, lastName: string): string {
  return `${formatName(firstName)} ${formatName(lastName)}`;
}

// Pluralize words
export function pluralize(count: number, singular: string, plural?: string): string {
  if (count === 1) return `${count} ${singular}`;
  return `${count} ${plural || singular + 's'}`;
}

// Ordinal numbers (1st, 2nd, 3rd, etc.)
export function formatOrdinal(num: number): string {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const value = num % 100;
  return num + (suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0]);
}

// Truncate text with ellipsis
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

// Truncate in middle (for long IDs, URLs, etc.)
export function truncateMiddle(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;

  const charsToShow = maxLength - 3;
  const frontChars = Math.ceil(charsToShow / 2);
  const backChars = Math.floor(charsToShow / 2);

  return text.substring(0, frontChars) + '...' + text.substring(text.length - backChars);
}

// Format list with commas and "and"
export function formatList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return items.join(' and ');

  const lastItem = items[items.length - 1];
  const otherItems = items.slice(0, -1);

  return `${otherItems.join(', ')}, and ${lastItem}`;
}

// Abbreviate large numbers (1K, 1M, etc.)
export function abbreviateNumber(num: number): string {
  if (num < 1000) return num.toString();
  if (num < 1000000) return `${(num / 1000).toFixed(1)}K`;
  if (num < 1000000000) return `${(num / 1000000).toFixed(1)}M`;
  return `${(num / 1000000000).toFixed(1)}B`;
}

// Format rating (e.g., "4.5 / 5")
export function formatRating(rating: number, maxRating: number = 5): string {
  return `${rating.toFixed(1)} / ${maxRating}`;
}

// Format match score percentage
export function formatMatchScore(score: number): string {
  return `${Math.round(score)}% match`;
}

// Format engagement rate
export function formatEngagementRate(rate: number): string {
  return `${rate.toFixed(1)}%`;
}

// Format team size range
export function formatTeamSizeRange(min: number, max: number): string {
  if (min === max) return pluralize(min, 'person', 'people');
  return `${min}-${max} people`;
}

// Format activity complexity
export function formatComplexity(complexity: string): string {
  const badges = {
    Low: '🟢 Low',
    Medium: '🟡 Medium',
    High: '🔴 High',
  };
  return badges[complexity as keyof typeof badges] || complexity;
}

// Format status badge text
export function formatStatus(status: string): string {
  return status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
}

// Format timezone display
export function formatTimezone(timezone: string): string {
  return timezone.replace(/_/g, ' ').replace(/\//g, ' / ');
}

// Format email domain
export function getEmailDomain(email: string): string {
  return email.split('@')[1] || '';
}

// Format URL for display (remove protocol)
export function formatUrlForDisplay(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

// Format participant count
export function formatParticipantCount(count: number): string {
  return pluralize(count, 'participant');
}

// Format response rate
export function formatResponseRate(responded: number, total: number): string {
  if (total === 0) return '0%';
  const rate = (responded / total) * 100;
  return `${rate.toFixed(0)}% (${responded}/${total})`;
}

// Format change percentage with sign
export function formatChange(change: number): string {
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change.toFixed(1)}%`;
}

// Format array to comma-separated string
export function formatArray(items: string[], limit?: number): string {
  if (!items || items.length === 0) return '';

  const displayItems = limit ? items.slice(0, limit) : items;
  const remaining = limit && items.length > limit ? items.length - limit : 0;

  let result = displayItems.join(', ');
  if (remaining > 0) {
    result += ` +${remaining} more`;
  }

  return result;
}
