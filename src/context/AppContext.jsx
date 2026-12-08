import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  SEED_USERS,
  SEED_VILLAGES,
  SEED_COMPLAINTS,
  SEED_WATER_TESTS,
  SEED_ASSIGNED_SAMPLES,
  SEED_NOTIFICATIONS,
  SEED_QR_TAPS,
  COMPLAINT_TIMELINE_STEPS,
} from "../data/seedData";
import { DEFAULT_WATER_STANDARDS, evaluateWaterSample } from "../utils/waterStandards";

const AppContext = createContext(null);

const KEYS = {
  USERS: "wqrs_users_v1",
  CURRENT_USER: "wqrs_current_user_v1",
  COMPLAINTS: "wqrs_complaints_v1",
  TESTS: "wqrs_water_tests_v1",
  ASSIGNED: "wqrs_assigned_samples_v1",
  VILLAGES: "wqrs_villages_v1",
  STANDARDS: "wqrs_standards_v1",
  NOTIFICATIONS: "wqrs_notifications_v1",
  QR_TAPS: "wqrs_qr_taps_v1",
};

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("LocalStorage write error:", err);
  }
}

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => readLS(KEYS.USERS, SEED_USERS));
  const [currentUser, setCurrentUser] = useState(() => readLS(KEYS.CURRENT_USER, null));
  const [complaints, setComplaints] = useState(() => readLS(KEYS.COMPLAINTS, SEED_COMPLAINTS));
  const [waterTests, setWaterTests] = useState(() => readLS(KEYS.TESTS, SEED_WATER_TESTS));
  const [assignedSamples, setAssignedSamples] = useState(() => readLS(KEYS.ASSIGNED, SEED_ASSIGNED_SAMPLES));
  const [villages, setVillages] = useState(() => readLS(KEYS.VILLAGES, SEED_VILLAGES));
  const [standards, setStandards] = useState(() => readLS(KEYS.STANDARDS, DEFAULT_WATER_STANDARDS));
  const [notifications, setNotifications] = useState(() => readLS(KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS));
  const [qrTaps, setQrTaps] = useState(() => readLS(KEYS.QR_TAPS, SEED_QR_TAPS));
  const [toast, setToast] = useState(null);

  useEffect(() => writeLS(KEYS.USERS, users), [users]);
  useEffect(() => writeLS(KEYS.CURRENT_USER, currentUser), [currentUser]);
  useEffect(() => writeLS(KEYS.COMPLAINTS, complaints), [complaints]);
  useEffect(() => writeLS(KEYS.TESTS, waterTests), [waterTests]);
  useEffect(() => writeLS(KEYS.ASSIGNED, assignedSamples), [assignedSamples]);
  useEffect(() => writeLS(KEYS.VILLAGES, villages), [villages]);
  useEffect(() => writeLS(KEYS.STANDARDS, standards), [standards]);
  useEffect(() => writeLS(KEYS.NOTIFICATIONS, notifications), [notifications]);
  useEffect(() => writeLS(KEYS.QR_TAPS, qrTaps), [qrTaps]);

  const showToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 4200);
  }, []);

  const pushNotification = useCallback((notif) => {
    const now = new Date();
    const formatted = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
    setNotifications((prev) => [
      {
        id: `NTF-${Date.now()}-${Math.floor(Math.random() * 100)}`,
        createdAt: formatted,
        read: false,
        ...notif,
      },
      ...prev,
    ]);
  }, []);

  const login = useCallback(
    (email, password) => {
      const found = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );
      if (!found) {
        return { success: false, error: "Invalid email or password. Try a demo account below." };
      }
      setCurrentUser(found);
      showToast(`Welcome back, ${found.name}!`, "success");
      return { success: true, user: found };
    },
    [users, showToast]
  );

  const demoLogin = useCallback(
    (role) => {
      const found = users.find((u) => u.role === role);
      if (found) {
        setCurrentUser(found);
        showToast(`Signed in as Demo ${role.toUpperCase()} (${found.name})`, "success");
        return found;
      }
      return null;
    },
    [users, showToast]
  );

  const register = useCallback(
    ({ name, email, phone, password, village, ward, address }) => {
      const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (exists) {
        return { success: false, error: "An account with this email already exists." };
      }
      const newUser = {
        id: `USR-CIT-${Date.now().toString().slice(-4)}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        phone: phone.trim(),
        role: "citizen",
        village,
        ward,
        address: address.trim(),
        joinedDate: new Date().toISOString().slice(0, 10),
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      showToast("Registration successful! Welcome to Water Quality Reporting System.", "success");
      return { success: true, user: newUser };
    },
    [users, showToast]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    showToast("You have been logged out safely.", "info");
  }, [showToast]);

  const updateProfile = useCallback(
    (updates) => {
      if (!currentUser) return;
      const updated = { ...currentUser, ...updates };
      setCurrentUser(updated);
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      showToast("Profile updated successfully.", "success");
    },
    [currentUser, showToast]
  );

  const submitComplaint = useCallback(
    (formData) => {
      const villageObj = villages.find((v) => v.name === formData.village);
      const jitterLat = (Math.random() - 0.5) * 0.008;
      const jitterLng = (Math.random() - 0.5) * 0.008;
      const now = new Date();
      const timestamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
      const uniqueNum = Math.floor(1050 + Math.random() * 8900);
      const id = `CMP-2026-${uniqueNum}`;

      const reporter = currentUser || users.find((u) => u.role === "citizen");
      const newComplaint = {
        id,
        title: formData.title.trim(),
        category: formData.category,
        village: formData.village,
        ward: formData.ward,
        location: formData.location.trim(),
        tapId: formData.tapId || "",
        description: formData.description.trim(),
        incidentDate: formData.incidentDate,
        createdAt: now.toISOString(),
        citizenId: reporter?.id || "USR-CIT-01",
        citizenName: formData.citizenName || reporter?.name || "Citizen Reporter",
        citizenPhone: reporter?.phone || "",
        status: "Pending",
        stageIndex: 0,
        assignedOfficerId: "",
        assignedOfficerName: "",
        adminRemarks: "",
        imageUrl: formData.imageUrl || "",
        imageName: formData.imageName || "",
        lat: (villageObj?.lat || 18.56) + jitterLat,
        lng: (villageObj?.lng || 73.8) + jitterLng,
        timeline: [
          {
            step: "Complaint Submitted",
            date: timestamp,
            note: formData.tapId
              ? `Submitted via QR Tap ${formData.tapId} by ${reporter?.name || "Citizen"}`
              : `Submitted via Citizen Portal by ${reporter?.name || "Citizen"}`,
          },
        ],
      };

      setComplaints((prev) => [newComplaint, ...prev]);
      pushNotification({
        userId: "USR-ADM-01",
        role: "admin",
        title: `New Complaint Filed: ${id}`,
        message: `${newComplaint.citizenName} reported "${newComplaint.category}" in ${newComplaint.village} (${newComplaint.ward}).`,
        type: "warning",
        complaintId: id,
      });
      showToast(`Complaint ${id} submitted successfully!`, "success");
      return newComplaint;
    },
    [villages, currentUser, users, pushNotification, showToast]
  );

  const updateComplaintByAdmin = useCallback(
    (complaintId, { status, stageIndex, assignedOfficerId, adminRemarks }) => {
      const officer = users.find((u) => u.id === assignedOfficerId);
      const now = new Date();
      const timestamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;

      setComplaints((prev) =>
        prev.map((c) => {
          if (c.id !== complaintId) return c;

          const nextStageIndex =
            typeof stageIndex === "number"
              ? stageIndex
              : status === "Resolved"
              ? 4
              : status === "In Progress"
              ? Math.max(c.stageIndex, 2)
              : c.stageIndex;

          const newTimeline = [...c.timeline];
          const targetStepName = COMPLAINT_TIMELINE_STEPS[nextStageIndex];
          const alreadyHasStep = newTimeline.some((t) => t.step === targetStepName);
          if (!alreadyHasStep && targetStepName) {
            newTimeline.push({
              step: targetStepName,
              date: timestamp,
              note:
                adminRemarks?.trim() ||
                (officer ? `Assigned to ${officer.name}` : `Status updated to ${status}`),
            });
          }

          return {
            ...c,
            status,
            stageIndex: nextStageIndex,
            assignedOfficerId: assignedOfficerId ?? c.assignedOfficerId,
            assignedOfficerName: officer ? officer.name : assignedOfficerId === "" ? "" : c.assignedOfficerName,
            adminRemarks: adminRemarks ?? c.adminRemarks,
            timeline: newTimeline,
          };
        })
      );

      const target = complaints.find((c) => c.id === complaintId);
      if (target) {
        pushNotification({
          userId: target.citizenId,
          role: "citizen",
          title: `Complaint ${complaintId} Updated: ${status}`,
          message: adminRemarks?.trim()
            ? `Authority note: "${adminRemarks.trim()}"`
            : `Your complaint in ${target.village} (${target.ward}) is now "${status}".`,
          type: status === "Resolved" ? "success" : "info",
          complaintId,
        });

        if (officer && assignedOfficerId !== target.assignedOfficerId) {
          const sampleId = `SMP-2026-${Math.floor(215 + Math.random() * 780)}`;
          setAssignedSamples((prev) => [
            {
              sampleId,
              complaintId,
              village: target.village,
              ward: target.ward,
              sourceLocation: target.location,
              assignedDate: now.toISOString().slice(0, 10),
              priority: target.category === "Suspected Contamination" ? "High" : "Medium",
              officerId: officer.id,
              officerName: officer.name,
              notes: adminRemarks || `Field inspection & lab test for ${target.title}`,
              status: "Pending Collection",
            },
            ...prev,
          ]);

          pushNotification({
            userId: officer.id,
            role: "officer",
            title: `New Inspection Assigned: ${sampleId}`,
            message: `Admin assigned ${complaintId} (${target.village}, ${target.ward}) to you.`,
            type: "info",
            complaintId,
          });
        }
      }

      showToast(`Complaint ${complaintId} updated.`, "success");
    },
    [users, complaints, pushNotification, showToast]
  );

  const addWaterTestResult = useCallback(
    (formData) => {
      const evaluation = evaluateWaterSample(formData, standards);
      const villageObj = villages.find((v) => v.name === formData.village);
      const officer = currentUser || users.find((u) => u.role === "officer");

      const newReport = {
        id: formData.sampleId.trim(),
        sampleId: formData.sampleId.trim(),
        village: formData.village,
        ward: formData.ward,
        sourceLocation: formData.sourceLocation?.trim() || `${formData.village} ${formData.ward} Sampling Point`,
        collectionDate: formData.collectionDate,
        ph: Number(formData.ph),
        tds: Number(formData.tds),
        turbidity: Number(formData.turbidity),
        hardness: Number(formData.hardness),
        bacterialResult: formData.bacterialResult,
        status: evaluation.status,
        evaluationReasons: evaluation.reasons,
        remarks: formData.remarks.trim(),
        reportFile: formData.reportFile || "laboratory_analysis_report.pdf",
        officerId: officer?.id || "USR-OFF-01",
        officerName: officer?.name || "Water Testing Officer",
        linkedComplaintId: formData.linkedComplaintId || "",
        lat: (villageObj?.lat || 18.56) + (Math.random() - 0.5) * 0.006,
        lng: (villageObj?.lng || 73.8) + (Math.random() - 0.5) * 0.006,
      };

      setWaterTests((prev) => [newReport, ...prev]);

      if (formData.assignedSampleId) {
        setAssignedSamples((prev) =>
          prev.map((s) =>
            s.sampleId === formData.assignedSampleId ? { ...s, status: "Completed" } : s
          )
        );
      }

      pushNotification({
        userId: "USR-ADM-01",
        role: "admin",
        title: `Lab Report Submitted: ${newReport.sampleId}`,
        message: `${newReport.village} (${newReport.ward}) sample status: ${newReport.status}.`,
        type: newReport.status === "Failed Test" ? "danger" : newReport.status === "Within Selected Limits" ? "success" : "warning",
      });

      showToast(`Test report ${newReport.sampleId} published (${newReport.status}).`, "success");
      return newReport;
    },
    [standards, villages, currentUser, users, pushNotification, showToast]
  );

  const addVillage = useCallback(
    ({ name, wardsText, population, waterSource }) => {
      const wards = wardsText
        .split(",")
        .map((w) => w.trim())
        .filter(Boolean);
      const newVillage = {
        id: `VIL-${Date.now().toString().slice(-3)}`,
        name: name.trim(),
        wards: wards.length ? wards : ["Ward 1", "Ward 2"],
        population: Number(population) || 2500,
        waterSource: waterSource.trim() || "Overhead Tank Grid",
        lat: 18.55 + (Math.random() - 0.5) * 0.05,
        lng: 73.81 + (Math.random() - 0.5) * 0.06,
        tapsCount: wards.length * 3 || 6,
      };
      setVillages((prev) => [...prev, newVillage]);
      showToast(`Village "${newVillage.name}" added.`, "success");
      return newVillage;
    },
    [showToast]
  );

  const addQrTap = useCallback(
    (tapData) => {
      const newTap = {
        tapId: tapData.tapId.trim().toUpperCase(),
        label: tapData.label.trim(),
        village: tapData.village,
        ward: tapData.ward,
        location: tapData.location.trim(),
        lastCleaned: new Date().toISOString().slice(0, 10),
        status: "Active",
      };
      setQrTaps((prev) => [newTap, ...prev]);
      showToast(`QR Tap ${newTap.tapId} registered.`, "success");
      return newTap;
    },
    [showToast]
  );

  const updateStandards = useCallback(
    (newStandards) => {
      setStandards(newStandards);
      showToast("Drinking-water reference standards updated.", "success");
    },
    [showToast]
  );

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback((role) => {
    setNotifications((prev) =>
      prev.map((n) => (!role || n.role === role ? { ...n, read: true } : n))
    );
  }, []);

  const resetDemoData = useCallback(() => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    setUsers(SEED_USERS);
    setComplaints(SEED_COMPLAINTS);
    setWaterTests(SEED_WATER_TESTS);
    setAssignedSamples(SEED_ASSIGNED_SAMPLES);
    setVillages(SEED_VILLAGES);
    setStandards(DEFAULT_WATER_STANDARDS);
    setNotifications(SEED_NOTIFICATIONS);
    setQrTaps(SEED_QR_TAPS);
    showToast("Demo data restored to initial state.", "info");
  }, [showToast]);

  const officers = users.filter((u) => u.role === "officer");

  return (
    <AppContext.Provider
      value={{
        users,
        officers,
        currentUser,
        complaints,
        waterTests,
        assignedSamples,
        villages,
        standards,
        notifications,
        qrTaps,
        toast,
        setToast,
        showToast,
        login,
        demoLogin,
        register,
        logout,
        updateProfile,
        submitComplaint,
        updateComplaintByAdmin,
        addWaterTestResult,
        addVillage,
        addQrTap,
        updateStandards,
        markNotificationRead,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
