export interface Committee {
  id: string;
  name: string;
  committeeName?: string;
  termId?: string;
  createdAt?: string;
}

export interface CreateCommitteeRequest {
  name?: string;
  committeeName?: string;
  termId?: string;
}

export type CommitteeProfessorRole = "ADVISOR" | "JURY";

export interface CommitteeProfessorAssignment {
  professorId: string;
  role: CommitteeProfessorRole;
}

export interface CommitteeDetail {
  id: string;
  committeeName: string;
  termId?: string;
  professors: CommitteeProfessorAssignment[];
  groupIds: string[];
}

export interface AssignCommitteeProfessorsRequest {
  professors: CommitteeProfessorAssignment[];
}
