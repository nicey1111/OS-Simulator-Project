
# OS CITY｜未來城市作業系統模擬器

- GitHub Pages：https://nicey1111.github.io/OS-Simulator-Project/
- GitHub Repository：https://github.com/nicey1111/OS-Simulator-Project

## 一、功能介紹

本專題以未來城市為主題，使用 HTML、CSS 及 JavaScript 製作三個作業系統互動模擬器。使用者可以透過自訂參數、逐步操作及視覺化結果，了解不同演算法的運作方式。

### Task 1｜CPU Scheduling（交通中樞）

- 支援 FCFS、SJF、Round Robin 排程演算法。
- 可自訂 Arrival Time、Burst Time 及 Time Quantum。
- 動態顯示 Gantt Chart 與 Ready Queue。
- 計算平均 Waiting Time 及 Turnaround Time。
- 比較不同排程演算法的結果。

### Task 2｜Process Synchronization（能源核心）

- 模擬兩個 Thread 操作共享變數。
- 可控制 LOAD、ADD、STORE 的執行順序。
- 顯示共享變數與各 Thread 的暫存器數值。
- 支援無鎖及 Mutex 模式。
- 呈現 Race Condition 與 Lost Update 現象。

### Task 3｜Page Replacement（記憶倉庫）

- 支援 FIFO、LRU、Clock 演算法。
- 可自訂 Reference String 及 Frame 數量。
- 逐步顯示頁面置換過程。
- 統計 Page Hit 與 Page Fault 次數。
- 比較不同頁面置換演算法的結果。

### 操作方式

1. 開啟 GitHub Pages 網址。
2. 選擇欲操作的城市區域。
3. 輸入測試資料並選擇演算法，或控制 Thread 執行順序。
4. 觀察模擬過程及執行結果。
5. 完成各城市挑戰以解鎖成就。

## 二、測試紀錄

每個模擬器分別使用兩組測試案例，將預期結果與實際測試結果進行比較，以驗證程式的正確性。

### Task 1：CPU Scheduling

#### 測試一

| Process | Arrival Time | Burst Time |
|---|---:|---:|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |
| P4 | 3 | 2 |

Time Quantum = 2

**FCFS Gantt Chart**

```text
|   P1   |  P2  | P3 | P4 |
0        5      8    9    11
```

**SJF Gantt Chart**

```text
|   P1   | P3 | P4 |  P2  |
0        5    6    8      11
```

**Round Robin Gantt Chart**

```text
| P1 | P2 | P3 | P1 | P4 | P2 | P1 |
0    2    4    5    7    9    10   11
```

**平均 Waiting Time 測試結果**

| 演算法 | 預期結果 | 實際測試結果 |
|---|---:|---:|
| FCFS | 4.00 | 4.00 |
| SJF | 3.25 | 3.25 |
| RR | 4.50 | 4.50 |

**平均 Turnaround Time 測試結果**

| 演算法 | 預期結果 | 實際測試結果 |
|---|---:|---:|
| FCFS | 6.75 | 6.75 |
| SJF | 6.00 | 6.00 |
| RR | 7.25 | 7.25 |

測試結論：實際測試結果與預期結果一致。

#### 測試二

| Process | Arrival Time | Burst Time |
|---|---:|---:|
| P1 | 2 | 4 |
| P2 | 2 | 1 |
| P3 | 8 | 2 |

Time Quantum = 2

**FCFS Gantt Chart**

```text
| IDLE |   P1   | P2 | IDLE | P3 |
0      2        6    7      8    10
```

**SJF Gantt Chart**

```text
| IDLE | P2 |   P1   | IDLE | P3 |
0      2    3        7      8    10
```

**Round Robin Gantt Chart**

```text
| IDLE | P1 | P2 | P1 | IDLE | P3 |
0      2    4    5    7      8    10
```

**平均 Waiting Time 測試結果**

| 演算法 | 預期結果 | 實際測試結果 |
|---|---:|---:|
| FCFS | 1.33 | 1.33 |
| SJF | 0.33 | 0.33 |
| RR | 1.00 | 1.00 |

**平均 Turnaround Time 測試結果**

| 演算法 | 預期結果 | 實際測試結果 |
|---|---:|---:|
| FCFS | 3.67 | 3.67 |
| SJF | 2.67 | 2.67 |
| RR | 3.33 | 3.33 |

測試結論：實際測試結果與預期結果一致。

**結果分析：**

兩組測試中，SJF 的平均等待時間皆最短。第二組測試也驗證了 CPU 在沒有程序可執行時，能夠正確呈現 IDLE 狀態。三種演算法的平均等待時間及平均周轉時間均符合預期結果。

### Task 2：Process Synchronization

#### 測試一：無鎖模式

初始 Counter = 0。

| 執行步驟 | T1 暫存器 | T2 暫存器 | Counter |
|---|---:|---:|---:|
| T1 LOAD | 0 | — | 0 |
| T2 LOAD | 0 | 0 | 0 |
| T1 ADD | 1 | 0 | 0 |
| T2 ADD | 1 | 1 | 0 |
| T1 STORE | 1 | 1 | 1 |
| T2 STORE | 1 | 1 | 1 |

- 預期結果：Counter = 1。
- 實際測試結果：Counter = 1。

測試結論：實際測試結果與預期結果一致，成功呈現 Lost Update 現象。

#### 測試二：Mutex 模式

初始 Counter = 0。

| 執行步驟 | 執行結果 |
|---|---|
| T1 LOAD | T1 取得 Mutex |
| T2 嘗試 LOAD | T2 等待 |
| T1 ADD | T1 暫存器變為 1 |
| T1 STORE | Counter = 1，釋放 Mutex |
| T2 LOAD | T2 取得 Mutex |
| T2 ADD | T2 暫存器變為 2 |
| T2 STORE | Counter = 2，釋放 Mutex |

- 預期結果：Counter = 2。
- 實際測試結果：Counter = 2。

測試結論：實際測試結果與預期結果一致，Mutex 成功避免 Lost Update。

**測試結果比較**

| 測試模式 | 預期 Counter | 實際 Counter |
|---|---:|---:|
| 無鎖交錯執行 | 1 | 1 |
| Mutex | 2 | 2 |

**結果分析：**

無鎖模式可能因兩個 Thread 同時讀取相同數值而發生 Lost Update。使用 Mutex 後，可以避免兩個 Thread 同時進入 Critical Section，使 Counter 得到正確結果。兩組實際測試結果皆與預期結果一致。

### Task 3：Page Replacement

#### 測試一

Reference String：

7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2

Frame = 3

| 演算法 | 預期 Page Hit | 實際 Page Hit | 預期 Page Fault | 實際 Page Fault |
|---|---:|---:|---:|---:|
| FIFO | 3 | 3 | 10 | 10 |
| LRU | 4 | 4 | 9 | 9 |
| Clock | 4 | 4 | 9 | 9 |

測試結論：實際測試結果與預期結果一致。

#### 測試二

Reference String：

1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5

| 演算法 | Frame | 預期 Page Hit | 實際 Page Hit | 預期 Page Fault | 實際 Page Fault |
|---|---:|---:|---:|---:|---:|
| FIFO | 3 | 3 | 3 | 9 | 9 |
| FIFO | 4 | 2 | 2 | 10 | 10 |
| LRU | 3 | 2 | 2 | 10 | 10 |

測試結論：實際測試結果與預期結果一致。

**結果分析：**

第一組測試中，LRU 與 Clock 的 Page Fault 次數較少。第二組測試中，FIFO 增加 Frame 數量後，Page Fault 反而增加，成功呈現 Belady's Anomaly 現象。各演算法的 Page Hit 與 Page Fault 次數皆符合預期結果。


## 三、創意設計

本專題將作業系統的三個重要概念融入未來城市的遊戲情境。

- **交通中樞：** 將程序比喻為車隊，透過不同排程策略控制車隊執行順序。
- **能源核心：** 透過兩台機器人操作共享能源，呈現程序同步與競爭問題。
- **記憶倉庫：** 將頁面比喻為資料箱，透過有限的倉位呈現頁面置換過程。

此外，加入 Gantt Chart、逐步播放、演算法比較、動態視覺化及成就解鎖系統，讓使用者透過完成城市任務，加深對作業系統原理的理解。

## 四、AI 使用說明

本次專題使用 ChatGPT 協助構思遊戲主題、設計操作介面、撰寫程式、規劃測試案例及除錯。

開發過程中發現成就進度無法正常跨頁累積的問題，因此利用 AI 協助修正，並增加成就狀態顯示及重置功能。

本人自行操作，將實際執行結果與預期結果進行比較，並將驗證結果記錄於測試紀錄中。

參考來源為作業系統課程教材、教師提供的專題簡報。
