// Konsep statistik untuk widget "Konsep hari ini". Satu konsep per hari,
// diputar berdasarkan tanggal lokal pengunjung. Isinya dasar-dasar dengan contoh sehari-hari
// dan rumusnya; sepertiga terkait ekonomi dan deret waktu, sesuai bidang Hasri.
import type { L } from '../lib/lang';

export type Concept = { name: L; text: L; formula: L };

export const concepts: Concept[] = [
  {
    name: { id: 'Rata-rata', en: 'Mean' },
    text: {
      id: 'Jumlah semua nilai dibagi banyaknya data. Mudah tertarik oleh segelintir nilai yang sangat besar.',
      en: 'The sum of all values divided by their count. Easily pulled by a few very large values.',
    },
    formula: 'x̄ = Σxᵢ / n',
  },
  {
    name: { id: 'Median', en: 'Median' },
    text: {
      id: 'Nilai tengah data terurut. Untuk gaji, median lebih adil karena tak terpengaruh gaji segelintir orang.',
      en: 'The middle of sorted data. For salaries it is fairer, as a few huge salaries do not move it.',
    },
    formula: { id: 'Me = x₍ₙ₊₁₎/₂  (n ganjil)', en: 'Me = x₍ₙ₊₁₎/₂  (odd n)' },
  },
  {
    name: { id: 'Modus', en: 'Mode' },
    text: {
      id: 'Nilai yang paling sering muncul, misalnya ukuran sepatu yang paling laku. Untuk data berkelompok:',
      en: 'The most frequent value, such as the best-selling shoe size. For grouped data:',
    },
    formula: 'Mo = L + d₁ / (d₁ + d₂) · c',
  },
  {
    name: { id: 'Simpangan Baku', en: 'Standard Deviation' },
    text: {
      id: 'Ukuran seberapa jauh data menyebar dari rata-ratanya. Makin kecil, makin seragam datanya.',
      en: 'How far data spread from their mean. The smaller it is, the more alike the data are.',
    },
    formula: 's = √( Σ(xᵢ − x̄)² / (n − 1) )',
  },
  {
    name: { id: 'Skor z', en: 'z-score' },
    text: {
      id: 'Berapa simpangan baku sebuah nilai berada dari rata-rata. z = 2 berarti jauh di atas rata-rata.',
      en: 'How many standard deviations a value lies from the mean. z = 2 means well above average.',
    },
    formula: 'z = (x − x̄) / s',
  },
  {
    name: { id: 'Koefisien Variasi', en: 'Coefficient of Variation' },
    text: {
      id: 'Membandingkan sebaran data yang satuannya berbeda, misalnya harga beras dan harga emas.',
      en: 'Compares spread across data in different units, such as rice prices and gold prices.',
    },
    formula: 'CV = s / x̄ × 100%',
  },
  {
    name: { id: 'Populasi dan Sampel', en: 'Population and Sample' },
    text: {
      id: 'Populasi adalah semua yang ingin diteliti; sampel adalah sebagian yang benar-benar diamati.',
      en: 'The population is everyone you want to study; the sample is the part you actually observe.',
    },
    formula: 'μ, σ, N  →  x̄, s, n',
  },
  {
    name: { id: 'Sampel Acak', en: 'Random Sample' },
    text: {
      id: 'Setiap anggota punya peluang yang sama untuk terpilih, seperti mengocok nama dalam undian.',
      en: 'Every member has the same chance of being chosen, like drawing names from a hat.',
    },
    formula: { id: 'P(terpilih) = n / N', en: 'P(chosen) = n / N' },
  },
  {
    name: { id: 'Peluang', en: 'Probability' },
    text: {
      id: 'Ukuran seberapa mungkin sesuatu terjadi, dari 0 (mustahil) sampai 1 (pasti).',
      en: 'How likely something is to happen, from 0 (impossible) to 1 (certain).',
    },
    formula: 'P(A) = n(A) / n(S)',
  },
  {
    name: { id: 'Peluang Bersyarat', en: 'Conditional Probability' },
    text: {
      id: 'Peluang A setelah diketahui B terjadi, misalnya peluang hujan bila langit sudah mendung.',
      en: 'The chance of A once B is known to have happened, like rain given a cloudy sky.',
    },
    formula: { id: 'P(A ', en: ' B) = P(A ∩ B) / P(B)' },
  },
  {
    name: { id: 'Persentil', en: 'Percentile' },
    text: {
      id: 'Persentil ke-90 berarti 90% data berada di bawah nilai itu, seperti pada grafik tumbuh kembang anak.',
      en: 'The 90th percentile means 90% of the data lie below it, as on a child\'s growth chart.',
    },
    formula: 'Pₖ = x₍ₖ₍ₙ₊₁₎/₁₀₀₎',
  },
  {
    name: { id: 'Korelasi', en: 'Correlation' },
    text: {
      id: 'Mengukur kekuatan hubungan linear dua variabel, dari −1 sampai 1. Ingat: korelasi bukan sebab-akibat.',
      en: 'Measures the strength of a linear relationship, from −1 to 1. Remember: correlation is not causation.',
    },
    formula: 'r = Sxy / √(Sxx · Syy)',
  },
  {
    name: { id: 'Pencilan', en: 'Outlier' },
    text: {
      id: 'Nilai yang jauh berbeda dari yang lain. Bisa salah catat, bisa juga temuan penting.',
      en: 'A value far from the rest. It may be a typo, or an important finding.',
    },
    formula: { id: 'x < Q₁ − 1,5·IQR  atau  x > Q₃ + 1,5·IQR', en: 'x < Q₁ − 1.5·IQR  or  x > Q₃ + 1.5·IQR' },
  },
  {
    name: { id: 'Hukum Bilangan Besar', en: 'Law of Large Numbers' },
    text: {
      id: 'Lempar koin 10 kali, bisa muncul 7 angka. Lempar 10.000 kali, proporsinya mendekati 50%.',
      en: 'Flip a coin 10 times and you may get 7 heads. Flip it 10,000 times and it nears 50%.',
    },
    formula: { id: 'x̄ₙ → μ  saat  n → ∞', en: 'x̄ₙ → μ  as  n → ∞' },
  },
  {
    name: { id: 'Margin of Error', en: 'Margin of Error' },
    text: {
      id: 'Survei menyebut 52% ± 3%: nilai sebenarnya kemungkinan besar antara 49% dan 55%.',
      en: 'A poll says 52% ± 3%: the true value most likely lies between 49% and 55%.',
    },
    formula: 'MoE = z · √( p(1 − p) / n )',
  },
  {
    name: { id: 'Distribusi Normal', en: 'Normal Distribution' },
    text: {
      id: 'Kurva lonceng: kebanyakan data dekat rata-rata, makin ke ujung makin jarang. Contohnya tinggi badan.',
      en: 'A bell curve: most data sit near the mean and get rarer towards the tails, like human height.',
    },
    formula: 'f(x) = e^(−(x − μ)² / 2σ²) / (σ√2π)',
  },
  {
    name: { id: 'Histogram', en: 'Histogram' },
    text: {
      id: 'Grafik batang yang menunjukkan berapa banyak data jatuh di tiap rentang nilai. Banyak kelas menurut Sturges:',
      en: 'A bar chart of how many data points fall in each range. Number of bins by Sturges\' rule:',
    },
    formula: { id: 'k = 1 + 3,3 · log n', en: 'k = 1 + 3.3 · log n' },
  },
  {
    name: { id: 'Hipotesis Nol', en: 'Null Hypothesis' },
    text: {
      id: 'Anggapan awal bahwa tidak ada efek atau perbedaan. Data diuji untuk melihat apakah layak ditolak.',
      en: 'The starting assumption of no effect or difference. Data are tested to see if it should be rejected.',
    },
    formula: 'H₀: μ = μ₀   vs   H₁: μ ≠ μ₀',
  },
  {
    name: { id: 'p-value', en: 'p-value' },
    text: {
      id: 'Peluang mendapat hasil seekstrem ini bila sebenarnya tidak ada efek. Kecil berarti sulit dianggap kebetulan.',
      en: 'The chance of a result this extreme if there were no real effect. Small means hard to call it luck.',
    },
    formula: { id: 'p = P( ', en: 'T' },
  },
  {
    name: { id: 'Regresi Linear', en: 'Linear Regression' },
    text: {
      id: 'Garis lurus terbaik yang melalui data, untuk melihat bagaimana satu variabel berubah terhadap yang lain.',
      en: 'The best straight line through the data, showing how one variable changes with another.',
    },
    formula: 'ŷ = a + bx,   b = Sxy / Sxx',
  },
  {
    name: { id: 'Inflasi', en: 'Inflation' },
    text: {
      id: 'Kenaikan harga secara umum. Inflasi 3% berarti belanja Rp100.000 kini jadi sekitar Rp103.000.',
      en: 'A general rise in prices. At 3% inflation, a Rp100,000 shopping bill becomes about Rp103,000.',
    },
    formula: { id: 'π = (IHKₜ − IHKₜ₋₁) / IHKₜ₋₁ × 100%', en: 'π = (CPIₜ − CPIₜ₋₁) / CPIₜ₋₁ × 100%' },
  },
  {
    name: { id: 'Indeks Harga', en: 'Price Index' },
    text: {
      id: 'Satu angka yang merangkum perubahan harga banyak barang, seperti IHK. Indeks Laspeyres:',
      en: 'One number summarising many price changes, like the CPI. The Laspeyres index:',
    },
    formula: 'Iₜ = Σpₜq₀ / Σp₀q₀ × 100',
  },
  {
    name: { id: 'Deret Waktu', en: 'Time Series' },
    text: {
      id: 'Data yang dicatat berurutan menurut waktu, terdiri atas tren, pola musiman, dan galat.',
      en: 'Data recorded in time order, made of trend, seasonality and error.',
    },
    formula: 'Yₜ = Tₜ + Sₜ + Eₜ',
  },
  {
    name: { id: 'Tren', en: 'Trend' },
    text: {
      id: 'Arah gerak jangka panjang sebuah deret waktu, naik atau turun, di luar naik-turun sesaat.',
      en: 'The long-run direction of a time series, up or down, beyond short-term ups and downs.',
    },
    formula: 'Tₜ = a + b·t',
  },
  {
    name: { id: 'Pola Musiman', en: 'Seasonality' },
    text: {
      id: 'Pola yang berulang pada waktu yang sama tiap tahun, seperti harga yang naik menjelang Lebaran.',
      en: 'A pattern that repeats at the same time each year, like prices rising before Eid.',
    },
    formula: { id: 'Sₜ = Sₜ₋ₛ ,  s = 12 (bulanan)', en: 'Sₜ = Sₜ₋ₛ ,  s = 12 (monthly)' },
  },
  {
    name: { id: 'Rata-rata Bergerak', en: 'Moving Average' },
    text: {
      id: 'Rata-rata k periode terakhir yang terus bergeser, untuk meredam naik-turun harian.',
      en: 'The average of the last k periods, shifted each step to smooth out daily noise.',
    },
    formula: 'MAₜ = (Yₜ + Yₜ₋₁ + … + Yₜ₋ₖ₊₁) / k',
  },
  {
    name: { id: 'Pemulusan Eksponensial', en: 'Exponential Smoothing' },
    text: {
      id: 'Ramalan berikutnya adalah campuran data terbaru dan ramalan sebelumnya; α mengatur bobotnya.',
      en: 'The next forecast blends the latest value with the previous forecast; α sets the weight.',
    },
    formula: 'Ŷₜ₊₁ = αYₜ + (1 − α)Ŷₜ',
  },
  {
    name: { id: 'Return', en: 'Return' },
    text: {
      id: 'Persentase untung atau rugi investasi. Beli Rp1.000, jual Rp1.100, return-nya 10%.',
      en: 'The percentage gain or loss on an investment. Buy at Rp1,000, sell at Rp1,100: a 10% return.',
    },
    formula: 'rₜ = (Pₜ − Pₜ₋₁) / Pₜ₋₁',
  },
  {
    name: { id: 'Volatilitas', en: 'Volatility' },
    text: {
      id: 'Seberapa besar harga naik-turun, diukur dari simpangan baku return. Makin tinggi, makin berisiko.',
      en: 'How much a price swings, measured by the standard deviation of returns. Higher means riskier.',
    },
    formula: 'σ = √( Σ(rₜ − r̄)² / (n − 1) )',
  },
  {
    name: { id: 'Diversifikasi', en: 'Diversification' },
    text: {
      id: 'Jangan taruh semua telur di satu keranjang: aset yang korelasinya rendah menurunkan risiko gabungan.',
      en: 'Don\'t put all your eggs in one basket: assets with low correlation lower the combined risk.',
    },
    formula: 'σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂',
  },
];
