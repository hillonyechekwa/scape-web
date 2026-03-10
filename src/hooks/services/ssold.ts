export class StorageServiceold {
  private static readonly USERS_KEY = 'earlyscape_users';
  private static readonly CURRENT_USER_KEY = 'earlyscape_current_user';
  private static readonly STUDENTS_KEY = 'earlyscape_students';
  private static readonly LOGIN_ATTEMPTS_KEY = 'earlyscape_login_attempts';


  // ============ USER MANAGEMENT ============

  static getUsers(): any[] {
    try {
      const users = localStorage.getItem(this.USERS_KEY);
      return users ? JSON.parse(users) : [];
    } catch (error) {
      console.error('Error getting users:', error);
      return [];
    }
  }

  static createUser(userData: CreateUserInput): any {
    const users = this.getUsers();
    const newUser = {
      _id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
      lastLogin: null,
    };

    users.push(newUser);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    return newUser;
  }

  static getUserByEmail(email: string): any | null {
    const users = this.getUsers();
    return users.find(user => user.email === email) || null;
  }

  static getUserById(id: string): any | null {
    const users = this.getUsers();
    return users.find(user => user._id === id) || null;
  }

  static updateUser(id: string, updates: Partial<any>): any {
    const users = this.getUsers();
    const index = users.findIndex(user => user._id === id);

    if (index === -1) {
      throw new Error('User not found');
    }

    users[index] = {
      ...users[index],
      ...updates,
      updatedAt: new Date(),
    };

    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));

    // Update current user if it's the same user
    const currentUser = this.getCurrentUser();
    if (currentUser && currentUser._id === id) {
      this.setCurrentUser(users[index]);
    }

    return users[index];
  }

  // ============ AUTHENTICATION ============

  static authenticateUser(email: string, password: string): any {
    const user = this.getUserByEmail(email);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Check if account is locked
    if (this.isAccountLocked(email)) {
      throw new Error('Account temporarily locked. Please try again later.');
    }

    // Simple password check (in real app, use hashing)
    if (user.password !== password) {
      this.incrementLoginAttempts(email);
      throw new Error('Invalid email or password');
    }

    // Reset login attempts on success
    this.resetLoginAttempts(email);

    // Update last login
    const updatedUser = {
      ...user,
      lastLogin: new Date(),
    };

    this.updateUser(user._id, { lastLogin: new Date() });
    return updatedUser;
  }

  static isAccountLocked(email: string): boolean {
    const attempts = this.getLoginAttempts(email);
    return attempts >= 5; // Lock after 5 failed attempts
  }

  static getLoginAttempts(email: string): number {
    const attemptsData = localStorage.getItem(this.LOGIN_ATTEMPTS_KEY);
    const attempts = attemptsData ? JSON.parse(attemptsData) : {};
    return attempts[email] || 0;
  }

  static incrementLoginAttempts(email: string): void {
    const attemptsData = localStorage.getItem(this.LOGIN_ATTEMPTS_KEY);
    const attempts = attemptsData ? JSON.parse(attemptsData) : {};
    attempts[email] = (attempts[email] || 0) + 1;
    localStorage.setItem(this.LOGIN_ATTEMPTS_KEY, JSON.stringify(attempts));
  }

  static resetLoginAttempts(email: string): void {
    const attemptsData = localStorage.getItem(this.LOGIN_ATTEMPTS_KEY);
    const attempts = attemptsData ? JSON.parse(attemptsData) : {};
    delete attempts[email];
    localStorage.setItem(this.LOGIN_ATTEMPTS_KEY, JSON.stringify(attempts));
  }

  // ============ SESSION MANAGEMENT ============

  static setCurrentUser(user: any): void {
    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));
  }

  static getCurrentUser(): any | null {
    try {
      const user = localStorage.getItem(this.CURRENT_USER_KEY);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  static clearCurrentUser(): void {
    localStorage.removeItem(this.CURRENT_USER_KEY);
  }

  static isAuthenticated(): boolean {
    return !!this.getCurrentUser();
  }

  // ============ REGISTRATION ============

  static async registerUser(userData: CreateUserInput, studentData?: Partial<CreateStudentInput>): Promise<{ user: any; student?: any }> {
    // Check if user exists
    if (this.getUserByEmail(userData.email)) {
      throw new Error('User with this email already exists');
    }

    // Create user
    const user = this.createUser(userData);

    let student = null;

    // If student, create student profile
    if (user.userType === 'student' && studentData) {
      student = this.createStudent({
        userId: user._id,
        email: user.email,
        firstName: user.name.split(' ')[0] || '',
        lastName: user.name.split(' ').slice(1).join(' ') || '',
        studentId: `STU${Date.now()}`,
        classLevel: 'JSS1',
        admissionDate: new Date(),
        status: 'active',
        schoolId: 'demo-school-id',
        preferences: {
          language: 'en',
          learningStyle: 'visual',
          notifications: {
            email: true,
            sms: false,
            push: true,
          },
          privacy: {
            shareWithParents: true,
            shareWithTeachers: true,
            sharePerformanceData: true,
          },
        },
        metadata: {
          onboardingCompleted: false,
          profileCompleteness: 0,
          riskFactors: [],
        },
        ...studentData,
      });

      // Link student to user
      this.updateUser(user._id, { studentProfile: student._id });
    }

    // Auto-login after registration
    this.setCurrentUser(user);

    return { user, student };
  }

  // ============ STUDENT MANAGEMENT ============

  static createStudent(studentData: any): any {
    const students = this.getStudents();
    const newStudent = {
      _id: `student_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...studentData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    students.push(newStudent);
    localStorage.setItem(this.STUDENTS_KEY, JSON.stringify(students));
    return newStudent;
  }

  static getStudents(): any[] {
    try {
      const students = localStorage.getItem(this.STUDENTS_KEY);
      return students ? JSON.parse(students) : [];
    } catch (error) {
      console.error('Error getting students:', error);
      return [];
    }
  }




  // ============ REGISTRATION ============


  // ============ COMPATIBILITY METHODS ============

  static verifyPassword(email: string, password: string): boolean {
    const user = this.getUserByEmail(email);
    return user && user.password === password;
  }
}
