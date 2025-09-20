# Streamlining Ticket Assignment for Efficient Support Operations

## 📌 Overview
The objective of this project is to implement an **automated ticket routing system** in ServiceNow for **ABC Corporation**.  
This solution improves operational efficiency by assigning support tickets to the correct teams automatically.  

✅ Benefits:  
- Faster issue resolution  
- Improved customer satisfaction  
- Optimized resource utilization within support operations  

---

## 🛠️ Implementation Steps

### 1. Users
- Navigate to **All → Users → New**  
- Create two users with required details  
- Submit both users  

### 2. Groups
- Navigate to **All → Groups → New**  
- Create two groups (e.g., Certificates, Platform)  
- Submit  

### 3. Roles
- Navigate to **All → Roles → New**  
- Create two roles (e.g., Certification_role, Platform_role)  
- Submit  

### 4. Tables
- Navigate to **All → Tables → New**  
- Create table: `Operations related`  
  - Label: **Operations related**  
  - Check: *Create module* & *Create mobile module*  
  - Menu name: **Operations related**  
- Add columns as required  
- Add choices for **Issue** field:  
  - Unable to login to platform  
  - 404 error  
  - Regarding certificates  
  - Regarding user expired  

### 5. Assign Roles & Users to Groups
- Certificates Group → Add **Katherine Pierce**, assign **Certification_role**  
- Platform Group → Add **Manne Niranjan**, assign **Platform_role**  

### 6. Assign Roles to Table
- Open `Operations related` table  
- Under **Application Access**, assign:  
  - **Platform_role**  
  - **Certification_role**  
- Apply for both **Read** and **Write** operations  

### 7. Create ACLs
- Navigate to **System Security → Access Control (ACL) → New**  
- For each ACL:  
  - Type: **Record**  
  - Operation: **Write**  
  - Table: `u_operations_related`  
  - Field: select (`priority`, `ticket_raised_date`, `name`, `issue`, `service_request_no`)  
  - Requires role: `admin`  

### 8. Flow Designer Automation

#### Flow 1: Assign to Certificates Group
- Trigger: Record created/updated in `Operations related`  
- Condition: `issue = Regarding Certificates`  
- Action: Update record → Assign to group = **Certificates**  

#### Flow 2: Assign to Platform Group
- Trigger: Record created/updated in `Operations related`  
- Conditions:  
  - `issue = Unable to login to platform`  
  - `issue = 404 error`  
  - `issue = Regarding user expired`  
- Action: Update record → Assign to group = **Platform**  

---

## ✅ Conclusion
The automated ticket routing solution in **ServiceNow** has streamlined support operations at ABC Corporation.  
By leveraging groups, roles, ACLs, and Flow Designer, the system ensures:  
- Accurate ticket assignment  
- Reduced delays in resolution  
- Higher customer satisfaction  

---

## 📂 Project Structure
