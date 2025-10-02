import { Request, Response } from 'express';
import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();

//관리자 로그인 
export const getAdminByIdAndPassword = async (req: Request, res: Response): Promise<any> => {

  try{
    const { id, pw } = req.body;
  
    if (!id || !pw) {
      return res.status(400).json({ 
        success:false,
        message:'요청 파라미터가 없습니다.' 
      });
    }
  
    const admin = await prisma.admin_user.findFirst({
      where: {
        id,
        pw,
      },
    });
    if (!admin) {
      return res.status(401).json({ 
        success:false,
        message:'아이디 또는 비밀번호가 일치하지 않습니다.' 
      });
    }
    return res.status(200).json({ 
      success:true,
      message:'관리자 로그인 성공', 
      data:admin 
    });
  }catch(error){
    
    return res.status(500).json({ 
      success:false,
      message:'서버 오류가 발생했습니다.',
      error:error
    });
  }


  
};

