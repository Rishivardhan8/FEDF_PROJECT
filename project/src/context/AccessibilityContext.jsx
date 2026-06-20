
import React, { createContext, useContext, useEffect, useState } from "react";

const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
  const [requests, setRequests] = useState(() => {
    const savedRequests = localStorage.getItem("requests");
    return savedRequests ? JSON.parse(savedRequests) : [];
  });

  const services = [
    "Wheelchair Assistance",
    "Visual Assistance",
    "Hearing Assistance",
    "Dietary Assistance",
    "Priority Boarding",
    "Medical Assistance",
    "Elderly Passenger Support",
    "Pregnant Passenger Assistance",
    "Mobility Aid Support",
    "Meet and Assist",
    "Airport Escort",
    "Special Seating Request",
    "Service Animal Assistance",
    "Oxygen Support",
    "Baggage Assistance",
  ];

  const staff = [
    {
      id: "S001",
      name: "Arjun Sharma",
      department: "Ground Operations",
    },
    {
      id: "S002",
      name: "Priya Nair",
      department: "Accessibility Support",
    },
    {
      id: "S003",
      name: "Rahul Verma",
      department: "Passenger Assistance",
    },
    {
      id: "S004",
      name: "Sneha Kapoor",
      department: "Ground Operations",
    },
    {
      id: "S005",
      name: "Vikram Rao",
      department: "Special Assistance",
    },
    {
      id: "S006",
      name: "Ananya Reddy",
      department: "Customer Support",
    },
    {
      id: "S007",
      name: "Karan Singh",
      department: "Accessibility Support",
    },
    {
      id: "S008",
      name: "Meera Joshi",
      department: "Passenger Services",
    },
  ];

  useEffect(() => {
    localStorage.setItem("requests", JSON.stringify(requests));
  }, [requests]);

  const addRequest = (request) => {
    const newRequest = {
      id: `REQ${Date.now()}`,
      status: "Pending",
      staffId: "",
      createdAt: new Date().toLocaleString(),
      ...request,
    };

    setRequests((prev) => [...prev, newRequest]);
  };

  const assignStaff = (requestId, staffId) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? {
              ...request,
              staffId,
              status: "Assigned",
            }
          : request
      )
    );
  };

  const updateRequest = (requestId, updatedData) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? {
              ...request,
              ...updatedData,
            }
          : request
      )
    );
  };

  const deleteRequest = (requestId) => {
    setRequests((prev) =>
      prev.filter((request) => request.id !== requestId)
    );
  };

  return (
    <AccessibilityContext.Provider
      value={{
        requests,
        services,
        staff,
        addRequest,
        assignStaff,
        updateRequest,
        deleteRequest,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => useContext(AccessibilityContext);

