import { NextRequest, NextResponse } from 'next/server';
import { unlink } from 'fs/promises';
import path from 'path';

export async function DELETE(request: NextRequest) {
  try {
    // Define the public directory path
    const publicDir = path.join(process.cwd(), 'public');
    const filePath = path.join(publicDir, 'resume.pdf');

    // Try to delete the file
    await unlink(filePath);

    return NextResponse.json({
      message: 'Resume deleted successfully'
    });

  } catch (error) {
    console.error('Delete error:', error);
    
    // Check if file doesn't exist
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return NextResponse.json(
        { message: 'No resume file found to delete' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
