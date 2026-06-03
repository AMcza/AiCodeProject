package org.example.cmmaicodebacktend.controller;

import cn.hutool.core.io.resource.ResourceUtil;
import jakarta.annotation.Resources;
import jakarta.servlet.http.HttpServletRequest;
import org.example.cmmaicodebacktend.common.BaseResponse;
import org.example.cmmaicodebacktend.common.ResultUtils;
import org.example.cmmaicodebacktend.constant.AppConstant;
import org.example.cmmaicodebacktend.exception.ErrorCode;
import org.example.cmmaicodebacktend.exception.ThrowUtils;
import org.example.cmmaicodebacktend.model.dto.app.AppDeployRequest;
import org.example.cmmaicodebacktend.model.entity.User;
import org.example.cmmaicodebacktend.service.AppService;
import org.example.cmmaicodebacktend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.HandlerMapping;

import java.io.File;

/**
 * 静态资源获取接口
 */
@RestController
@RequestMapping("/static")
public class StaticResourceController {

    @Autowired
    private UserService userService;

    @Autowired
    private AppService appService;

    //应用生成根目录(用于浏览)
    private static final String PREVIEW_ROOT_DIR= AppConstant.CODE_OUTPUT_ROOT_DIR;

    /**
     * 提供静态资源访问，支持目录重定向
     * 访问格式：http://localhost:8123/api/static/{deployKey}[/{fileName}]
     * @param deployKey
     * @param request
     * @return
     */
    @GetMapping("/{deployKey}/**")
    public ResponseEntity<Resource> serveStaticResource(@PathVariable String deployKey, HttpServletRequest request){
        try{
            //获取资源路径
            String resourcePath=(String) request.getAttribute(HandlerMapping.PATH_WITHIN_HANDLER_MAPPING_ATTRIBUTE);
            resourcePath=resourcePath.substring(("/static/"+deployKey).length());
            //如果是目录访问(不带斜杠),重定向到斜杠的URL
            if(resourcePath.isEmpty()){
                HttpHeaders headers=new HttpHeaders();
                headers.add("Location",request.getRequestURI()+"/");
                return new ResponseEntity<>(headers, HttpStatus.MOVED_PERMANENTLY);
            }
            //默认返回index.html
            if(resourcePath.equals("/")){
                resourcePath="/index.html";
            }
            //构建文件路径
            String filePath=PREVIEW_ROOT_DIR+"/"+deployKey+resourcePath;
            File file=new File(filePath);
            //检查文件是否存在
            if(!file.exists()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
            }
            //返回文件资源
            Resource resource=new FileSystemResource(file);
            return ResponseEntity.ok()
                    .header("Content-Type",getContentTypeWithCharset(filePath))
                    .body(resource);
        }catch (Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * 根据文件扩展名返回字符编码的Content-Type
     * @param filePath
     * @return
     */
    private String getContentTypeWithCharset(String filePath){
        if(filePath.endsWith(".html")) return "text/html;charset=UTF-8";
        if(filePath.endsWith(".css")) return "text/css;charset=UTF-8";
        if(filePath.endsWith(".js")) return "application/javascript;charset=UTF-8";
        if(filePath.endsWith(".png")) return "image/png";
        if(filePath.endsWith(".jpg")) return "image/jpeg";
        return "application/octet-stream";
    }


}
